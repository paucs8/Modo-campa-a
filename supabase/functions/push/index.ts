// Avisos al móvil de Modo Campaña.
// - La app la llama con la sesión del usuario para avisar a un amigo (caña, duelo, invitación, reacción, adelantamiento).
// - El cron la llama cada hora con el secreto CRON_SECRET para el recordatorio diario.
// Secretos necesarios: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, CRON_SECRET (SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY ya vienen puestos).
import webpush from 'npm:web-push@3.6.7';
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-cron-secret' };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
webpush.setVapidDetails('mailto:avisos@modo-campana.app', Deno.env.get('VAPID_PUBLIC_KEY')!, Deno.env.get('VAPID_PRIVATE_KEY')!);

// Avisos que se mandan aunque no sea uno de tus rivales (son cosas que te mandan a ti directamente)
const DIRECT = ['duel', 'invite', 'avatar'];
const KINDS = ['nudge', 'duel', 'invite', 'react', 'overtake', 'avatar'];

type Sub = { endpoint: string; p256dh: string; auth: string; user_id: string; kinds: string[]; rivals: string[]; hour: number; hour2: number | null; done_day: string | null };

async function sendTo(subs: Sub[], payload: Record<string, unknown>) {
  let sent = 0;
  await Promise.all(subs.map(async s => {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(payload), { TTL: 60 * 60 * 12 });
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await admin.from('push_subs').delete().eq('endpoint', s.endpoint);   // suscripción caducada
    }
  }));
  return sent;
}

const madrid = () => {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hour12: false }).formatToParts(new Date());
  const get = (t: string) => parts.find(p => p.type === t)!.value;
  return { day: `${get('year')}-${get('month')}-${get('day')}`, hour: Number(get('hour')) % 24 };
};

// ---- Jefe de la semana (el mismo cálculo que hace la app) ----
// Avisa una vez por semana cuando le queda poca vida y otra cuando lo tumbáis, para que entréis a rematarlo o a por el botín.
const hash = (str: string) => [...str].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
const addDays = (d: string, n: number) => { const t = new Date(d + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const mondayOf = (d: string) => addDays(d, -((new Date(d + 'T12:00:00Z').getUTCDay() + 6) % 7));
type Prof = { user_id: string; week?: string; week_xp?: number; chests_week?: number; look?: { wk?: { w: string; trains: number; active: number }; gw?: string[] } };
const BOSSES = [
  { per: 2, boss: 'El Sofá', val: (r: Prof, mon: string) => (r.look?.wk?.w === mon ? r.look.wk.trains || 0 : 0) },
  { per: 4, boss: 'La Pereza', val: (r: Prof, mon: string) => (r.look?.wk?.w === mon ? r.look.wk.active || 0 : 0) },
  { per: 3, boss: 'El Dragón Avaro', val: (r: Prof, mon: string) => (r.week === mon ? r.chests_week || 0 : 0) },
  { per: 120, boss: 'La Sombra del Lunes', val: (r: Prof, mon: string) => (r.week === mon ? r.week_xp || 0 : 0) },
];
async function bossAlert(day: string) {
  const mon = mondayOf(day), prev = addDays(mon, -7);
  const { data: rows } = await admin.from('profiles').select('user_id,week,week_xp,chests_week,look');
  const all = (rows || []) as Prof[];
  if (all.length < 2) return 0;
  const n = Math.max(2, all.filter(r => r.week === mon || r.week === prev).length);
  const kind = BOSSES[hash(mon) % BOSSES.length];
  // Igual que en la app: cada vez que el grupo ya lo tumbó, vuelve con un 25 % más de vida (hasta la fase 4)
  const won = new Set(all.flatMap(r => (Array.isArray(r.look?.gw) ? r.look!.gw! : [])));
  const fase = Math.min(4, 1 + [...won].filter(w => w < mon && BOSSES[hash(w) % BOSSES.length] === kind).length);
  const target = Math.round(kind.per * n * (1 + 0.25 * (fase - 1)));
  const total = all.reduce((a, r) => a + kind.val(r, mon), 0), hp = target - total;
  const stage = hp <= 0 ? 'ko' : hp <= target * 0.35 && total > 0 ? 'low' : '';
  if (!stage) return 0;
  const tag = `boss-${stage}:${mon}`;
  const { data: subs } = await admin.from('push_subs').select('*').contains('kinds', ['reminder']);
  const { data: done } = await admin.from('push_log').select('to_id').eq('kind', tag);
  const already = new Set((done || []).map((d: { to_id: string }) => d.to_id));
  const users = [...new Set(((subs || []) as Sub[]).map(s => s.user_id))].filter(u => !already.has(u));
  const left = 7 - Math.round((Date.parse(day) - Date.parse(mon)) / 864e5);
  const name = kind.boss + (fase > 1 ? ' ' + ['', '', 'II', 'III', 'IV'][fase] : '');
  const msg = stage === 'ko'
    ? { title: `⚔️ ¡Habéis tumbado a ${name}!`, body: 'Entra a recoger el botín: monedas y XP para cada uno.' }
    : { title: `👹 A ${name} le queda poca vida`, body: left > 1 ? `Entre todos casi lo tenéis. Quedan ${left} días para rematarlo.` : 'Hoy es el último día para rematarlo entre todos.' };
  let sent = 0;
  for (const u of users) {
    sent += await sendTo(((subs || []) as Sub[]).filter(s => s.user_id === u), { ...msg, url: './', tag: 'boss' });
    await admin.from('push_log').insert({ from_id: u, to_id: u, kind: tag });
  }
  return sent;
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const body = await req.json().catch(() => ({}));

  // ---- Recordatorio diario (cron cada hora) ----
  if (body.cron) {
    if (req.headers.get('x-cron-secret') !== Deno.env.get('CRON_SECRET')) return json({ error: 'no' }, 401);
    const { day, hour } = madrid();
    const { data: subs } = await admin.from('push_subs').select('*').or(`hour.eq.${hour},hour2.eq.${hour}`).contains('kinds', ['reminder']);
    const pending = (subs || []).filter((s: Sub) => s.done_day !== day);
    const ids = [...new Set(pending.map((s: Sub) => s.user_id))];
    const { data: profiles } = ids.length ? await admin.from('profiles').select('user_id,name,streak,week,week_xp,look').in('user_id', ids) : { data: [] };
    // Domingo: la liga acaba hoy, así que se mira a quién tienes justo delante
    const sunday = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short' }).format(new Date()) === 'Sun';
    const { data: league } = sunday ? await admin.from('profiles').select('user_id,name,week,week_xp') : { data: [] };
    let sent = 0;
    for (const id of ids) {
      type P = { name?: string; streak?: number; week?: string; week_xp?: number; look?: { td?: { d: string; left: number; chest: boolean; active: boolean } } };
      const p = (profiles || []).find((x: { user_id: string }) => x.user_id === id) as P | undefined;
      const streak = p?.streak || 0, td = p?.look?.td && p.look.td.d === day ? p.look.td : null;
      const left = td ? td.left : 3, active = td ? td.active : false;
      let title = '⚔️ Te quedan misiones hoy', text = 'Haz 3 misiones y abre el cofre.';
      if (td && td.chest) { title = ''; }
      else if (streak > 1 && !active) { title = `🔥 Tu racha de ${streak} días se rompe hoy`; text = left ? `Con una misión la salvas. Y ${left === 1 ? 'te falta 1' : `te faltan ${left}`} para el cofre.` : 'Haz cualquier cosa hoy y sigue.'; }
      else if (left === 1) { title = '🎁 Te falta 1 misión para el cofre'; text = 'Una más y lo abres.'; }
      else if (left > 1) { title = `🎁 Te faltan ${left} misiones para el cofre`; text = streak > 1 ? `Llevas ${streak} días de racha. A por el cofre.` : 'Elige las que quieras de hoy.'; }
      if (sunday && p?.week) {
        const ahead = (league || []).filter((r: { user_id: string; week: string; week_xp: number }) => r.week === p.week && r.user_id !== id && r.week_xp > (p.week_xp || 0)).sort((a: { week_xp: number }, b: { week_xp: number }) => a.week_xp - b.week_xp)[0] as { name: string; week_xp: number } | undefined;
        const gap = ahead ? ahead.week_xp - (p.week_xp || 0) : 0;
        if (ahead && gap <= 60) { title = `🏆 Estás a ${gap} XP de ${ahead.name}`; text = 'La liga acaba hoy a medianoche. Un entreno y le pasas.'; }
      }
      if (!title) continue;
      sent += await sendTo(pending.filter((s: Sub) => s.user_id === id), { title, body: text, url: './', tag: 'reminder' });
    }
    // Recordatorios de «Cada día» (pastilla, creatina…) a la hora que eligió cada uno, si aún no lo ha marcado hoy
    const { data: withItems } = await admin.from('push_subs').select('*').contains('items', [{ h: hour }]);
    for (const s of (withItems || []) as (Sub & { items: { n: string; h: number; d: string | null }[] })[]) {
      const due = (s.items || []).filter(i => i.h === hour && i.d !== day);
      if (!due.length) continue;
      sent += await sendTo([s], { title: due.length === 1 ? `⏰ ${due[0].n}` : `⏰ Te toca: ${due.map(i => i.n).join(', ')}`, body: 'Aún no lo has marcado hoy. Toca para apuntarlo.', url: './', tag: 'daily-' + hour });
    }
    if (hour >= 10 && hour <= 22) sent += await bossAlert(day);
    return json({ ok: true, hour, sent });
  }

  // ---- Aviso de un jugador a otro ----
  const token = (req.headers.get('authorization') || '').replace('Bearer ', '');
  const { data: auth } = await admin.auth.getUser(token);
  const from = auth?.user;
  if (!from) return json({ error: 'sin sesión' }, 401);
  const { to, kind, title, text, url } = body as { to?: string; kind?: string; title?: string; text?: string; url?: string };
  if (!to || !kind || !KINDS.includes(kind) || !title || (to === from.id && kind !== 'avatar')) return json({ error: 'datos' }, 400);
  // «Tu personaje está listo» solo lo puede mandar el ordenador que genera (cuenta de admin)
  if (kind === 'avatar') {
    const { data: isAdmin } = await admin.from('admins').select('user_id').eq('user_id', from.id).maybeSingle();
    if (!isAdmin) return json({ error: 'no' }, 403);
  }

  // Que no se pueda usar para mandar spam: máximo 30 avisos por hora de cada jugador
  const since = new Date(Date.now() - 3600_000).toISOString();
  const { count } = await admin.from('push_log').select('id', { count: 'exact', head: true }).eq('from_id', from.id).gte('created_at', since);
  if ((count || 0) >= 30) return json({ error: 'demasiados' }, 429);
  await admin.from('push_log').insert({ from_id: from.id, to_id: to, kind });

  const { data: subs } = await admin.from('push_subs').select('*').eq('user_id', to);
  const ok = (subs || []).filter((s: Sub) => (kind === 'avatar' || s.kinds.includes(kind)) && (DIRECT.includes(kind) || !s.rivals.length || s.rivals.includes(from.id)));
  const sent = await sendTo(ok, { title: String(title).slice(0, 80), body: String(text || '').slice(0, 160), url: url || './', tag: kind });
  return json({ ok: true, sent });
});
