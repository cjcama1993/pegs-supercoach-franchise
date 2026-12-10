// PEGS v15 start-up.
// League data lives in private storage and is only downloaded after logging
// in. Files are kept on this device by fingerprint, so they download again
// only when they change. The current season loads first; the full score
// history follows in the background.
(() => {
  'use strict';
  const VERSION = '15.0.14';
  const CONFIG = window.PEGS_CONFIG || {};
  const BASE = String(CONFIG.supabaseUrl || '').replace(/\/$/, '');
  const KEY = CONFIG.supabaseAnonKey || '';
  const CACHE = 'pegs-league-data-v15';
  const REMEMBER = 'pegs-keep-signed-in-v15';
  const TEAM_TOKEN = 'pegs-supabase-token-v6', TEAM_REFRESH = 'pegs-supabase-refresh-v14';
  const COMM_TOKEN = 'pegs-commissioner-supabase-token-v14q', COMM_REFRESH = 'pegs-commissioner-supabase-refresh-v14q';
  const boot = window.PEGS_BOOT = { version: VERSION, gateOnly: false, source: '', scoresReady: false, history: null };
  // On the Commissioner's own computer (START_LOCAL), ?data=local shows the
  // league-data.js in the website folder instead of the published files, so a
  // corrected workbook can be checked and then published from Backups.
  const LOCAL_PREVIEW = location.protocol === 'file:' || /^(localhost|127\.|\[::1\])/.test(location.hostname);
  const LOCAL_DATA = LOCAL_PREVIEW && new URLSearchParams(location.search).get('data') === 'local';

  const store = () => (localStorage.getItem(REMEMBER) ? localStorage : sessionStorage);
  function tokenExpiry(token) {
    try { const p = JSON.parse(atob(String(token).split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))); return Number(p.exp || 0) * 1000; } catch (_) { return 0; }
  }
  async function refresh(tokenKey, refreshKey, storage) {
    const run = async () => {
      const rt = storage.getItem(refreshKey);
      if (!rt) return '';
      const res = await fetch(`${BASE}/auth/v1/token?grant_type=refresh_token`, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: rt }) });
      if (!res.ok) { storage.removeItem(tokenKey); storage.removeItem(refreshKey); return ''; }
      const data = await res.json();
      storage.setItem(tokenKey, data.access_token || '');
      if (data.refresh_token) storage.setItem(refreshKey, data.refresh_token);
      return data.access_token || '';
    };
    return navigator.locks?.request ? navigator.locks.request('pegs-auth-refresh', run) : run();
  }
  async function validToken(tokenKey, refreshKey, storage) {
    const t = storage.getItem(tokenKey);
    if (t && tokenExpiry(t) > Date.now() + 60000) return t;
    if (!storage.getItem(refreshKey)) return '';
    try { return await refresh(tokenKey, refreshKey, storage); } catch (_) { return t || ''; }
  }
  async function signedInToken() {
    return (await validToken(TEAM_TOKEN, TEAM_REFRESH, store())) || (await validToken(COMM_TOKEN, COMM_REFRESH, sessionStorage));
  }

  async function sha256Hex(text) {
    if (!globalThis.crypto?.subtle) return '';   // only on plain-http addresses other than localhost
    const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  async function cached(name, sha) {
    try { const c = await caches.open(CACHE); const r = await c.match(`/__pegs/league/${name}@${sha}`); return r ? await r.text() : null; } catch (_) { return null; }
  }
  async function remember(name, sha, text) {
    try {
      const c = await caches.open(CACHE);
      for (const req of await c.keys()) if (req.url.includes(`/__pegs/league/${name}@`)) await c.delete(req);
      await c.put(`/__pegs/league/${name}@${sha}`, new Response(text, { headers: { 'Content-Type': 'application/json' } }));
    } catch (_) { /* storage full or private mode: just don't keep it */ }
  }
  async function fetchFile(file, token) {
    const hit = await cached(file.name, file.sha256);
    if (hit) return JSON.parse(hit);
    const res = await fetch(`${BASE}/storage/v1/object/authenticated/pegs-private/${file.path}`, { headers: { apikey: KEY, Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error(`League file ${file.name} could not be downloaded (${res.status}).`);
    let text;
    if (file.encoding === 'gzip') {
      if (typeof DecompressionStream !== 'function') throw new Error('Please update your browser to use PEGS.');
      text = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).text();
    } else text = await res.text();
    const sum = await sha256Hex(text);
    if (sum && sum !== file.sha256) throw new Error(`League file ${file.name} did not download correctly. Reload to try again.`);
    void remember(file.name, file.sha256, text);
    return JSON.parse(text);
  }
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = () => resolve(true); s.onerror = () => reject(new Error(`Could not load ${src}`));
      document.body.appendChild(s);
    });
  }
  async function rest(path, token, method = 'GET', body = null) {
    const res = await fetch(`${BASE}/rest/v1/${path}`, { method, headers: { apikey: KEY, Authorization: `Bearer ${token || KEY}`, 'Content-Type': 'application/json', 'x-pegs-version': VERSION }, body: body ? JSON.stringify(body) : undefined });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.status === 204 ? null : res.json();
  }
  function gateOnlyData(teams) {
    return {
      meta: { season: new Date().getFullYear(), gateOnly: true }, rules: { positionMax: {}, mainContractCap: 0, fieldCap: 0, rookieContractCap: 0, maxFieldPlayers: 0 }, settings: {},
      teams: teams.map(t => ({ key: t.key, name: t.name, owner: t.owner, code: String(t.key).slice(0, 3), accent: '#4d91ff', caps: {}, counts: {} })),
      rosters: {}, openingRound: {}, roundSchedule: {}, fixtures: [], roundTotals: {}, roundScores: {}, ladder: [], draft: {}, transactions: [], honours: [], playerPool: [], finals: {}
    };
  }
  function fail(message) {
    const el = document.getElementById('access-login-status');
    if (el) { el.textContent = message; el.classList.add('is-error'); }
    console.error('PEGS start-up:', message);
  }

  async function start() {
    let token = '';
    try { token = BASE ? await signedInToken() : ''; } catch (_) { token = ''; }
    if (token && LOCAL_DATA) {
      try { await loadScript(`league-data.js?t=${Date.now()}`); boot.source = 'local-file'; boot.scoresReady = true; return loadScript(`app.js?v=${VERSION}`); }
      catch (_) { fail('There is no league-data.js in this website folder. Run extract_workbook.py first, or open PEGS without ?data=local.'); return; }
    }
    if (token) {
      try {
        const files = await rest('pegs_league_files?select=name,path,sha256,encoding', token);
        const byName = Object.fromEntries((files || []).map(f => [f.name, f]));
        if (byName['league-core']) {
          const scoresFile = byName['league-scores'];
          const scores = scoresFile ? fetchFile(scoresFile, token) : Promise.resolve({ roundScores: {} });
          const core = await fetchFile(byName['league-core'], token);
          core.roundScores = core.roundScores || {};
          window.LEAGUE_DATA = core;
          boot.source = 'private';
          boot.files = byName;
          boot.scores = scores.then(s => {
            Object.assign(window.LEAGUE_DATA.roundScores, (s && s.roundScores) || {});
            boot.scoresReady = true;
            window.dispatchEvent(new CustomEvent('pegs:data-ready', { detail: { part: 'scores' } }));
          }).catch(e => console.warn(e));
          if (byName['league-history']) boot.history = () => fetchFile(byName['league-history'], token);
          // The current season's scores are needed before the first screen.
          if (scoresFile && await cached('league-scores', scoresFile.sha256)) await boot.scores;
          return loadScript(`app.js?v=${VERSION}`);
        }
      } catch (e) {
        console.warn('Private league data unavailable, trying the bundled copy', e);
      }
      // Before the Commissioner has run the v15 upgrade: the bundled file.
      try { await loadScript(`league-data.js?v=${VERSION}`); boot.source = 'bundled'; boot.scoresReady = true; return loadScript(`app.js?v=${VERSION}`); }
      catch (_) { fail('League data could not be loaded. Check your connection and reload.'); return; }
    }
    // Not signed in: show the login screen without any league data.
    try {
      const teams = BASE ? await rest('rpc/pegs_login_options', '', 'POST', {}) : [];
      if (Array.isArray(teams) && teams.length) {
        window.LEAGUE_DATA = gateOnlyData(teams);
        boot.gateOnly = true; boot.source = 'login';
        return loadScript(`app.js?v=${VERSION}`);
      }
    } catch (_) { /* older database: fall back to the bundled file */ }
    try { await loadScript(`league-data.js?v=${VERSION}`); boot.source = 'bundled'; boot.scoresReady = true; return loadScript(`app.js?v=${VERSION}`); }
    catch (_) { fail('PEGS could not start. Check your connection and reload.'); }
  }

  boot.afterLogin = () => { location.reload(); };
  // Reads one published league file (used when publishing corrected files).
  boot.readPrivateFile = async name => {
    const token = await signedInToken();
    const rows = await rest(`pegs_league_files?select=name,path,sha256,encoding&name=eq.${encodeURIComponent(name)}`, token);
    return rows && rows[0] ? fetchFile(rows[0], token) : null;
  };
  boot.ready = start();
})();
