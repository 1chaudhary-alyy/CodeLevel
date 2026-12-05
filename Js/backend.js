// CodeLevel Supabase backend layer.
(function () {
  var cfg = (typeof SUPABASE !== 'undefined') ? SUPABASE : {};
  var url = cfg && cfg.url ? String(cfg.url).trim() : '';
  var key = cfg && cfg.anonKey ? String(cfg.anonKey).trim() : '';
  var CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  var client = null, ready = null, on = false, synced = false;

  function read(k, f) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v === null || v === undefined ? f : v; } catch (e) { return f; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function raw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function sessionRaw(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function enabled() { return !!(url && key && /^https?:\/\//.test(url)); }
  function loadScript(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.async = true; s.onload = res; s.onerror = function () { rej(new Error('Supabase script could not load')); }; document.head.appendChild(s); }); }
  function rpc(name, args) { if (!client) return Promise.resolve(null); return client.rpc(name, args || {}).then(function (r) { if (r.error) throw r.error; return r.data; }); }
  function silent(p) { return Promise.resolve(p).catch(function (e) { console.warn('[CodeLevel]', e && e.message ? e.message : e); return null; }); }
  function adminKey() { var c = sessionRaw('cp_admin_code') || raw('cp_admin_code'); return c || (typeof ADMIN_CODE !== 'undefined' ? ADMIN_CODE : ''); }
  function hashKey(code) { try { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(code))).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); } catch (e) { return Promise.resolve(null); } }
  function isMe(row, sess) { if (!row || !sess) return false; var k = read('cp_key_' + sess.code, null); if (k) return row.key === k || row.code === k; return row.code === sess.code; }

  function pullProfiles() {
    return silent(rpc('leaderboard')).then(function (rows) {
      if (!Array.isArray(rows) || !rows.length) return;
      var p = read('cp_profiles', {}) || {};
      rows.forEach(function (r) { if (!r || !r.key) return; p[r.key] = { code: r.key, key: r.key, nick: r.nick || 'Learner', points: +r.points || 0, levels: +r.levels || 0, streak: +r.streak || 0, courses: +r.courses || 0, updated: r.updated ? Date.parse(r.updated) : Date.now(), perCourse: r.per_course || {}, remote: true }; });
      write('cp_profiles', p);
    });
  }
  function pullState(code) { if (!code) return Promise.resolve(); return silent(rpc('get_progress', { p_code: code })).then(function (d) { if (!d || typeof d !== 'object' || !Object.keys(d).length) return; var k = 'cp_state_' + code; if (read(k, null)) return; write(k, d); }); }
  function pullCerts(code) { if (!code) return Promise.resolve(); return silent(rpc('my_certificates', { p_code: code })).then(function (rows) { if (!Array.isArray(rows) || !rows.length) return; var reg = read('cp_certs', {}) || {}; rows.forEach(function (r) { if (!r || !r.id) return; reg[r.id] = { name: r.name, course: r.course, date: r.date, code: r.code, remote: true }; }); write('cp_certs', reg); }); }
  function adminPullCodes() { return silent(rpc('admin_list_codes', { p_code: adminKey() })).then(function (rows) { if (!Array.isArray(rows)) return; write('cp_codes', rows.map(function (r) { return { code: r.code, course: r.course, note: r.note || '', created: r.created ? Date.parse(r.created) : Date.now(), expires: r.expires ? Date.parse(r.expires) : null, used: !!r.used, usedAt: r.used_at ? Date.parse(r.used_at) : null, issuedTo: r.issued_to || '', remote: true }; })); }); }
  function adminPullEvents() { return silent(rpc('admin_events', { p_code: adminKey(), p_limit: 800 })).then(function (rows) { if (!Array.isArray(rows)) return; write('cp_analytics', rows.map(function (r) { return { t: +r.t || Date.now(), e: r.e, p: r.p, d: r.d || {}, remote: true }; })); }); }

  function hydrate() {
    if (!client || synced) return Promise.resolve();
    synced = true;
    var sess = read('cp_session', null), jobs = [pullProfiles()];
    if ((document.body.dataset.page || '') === 'admin' && sessionStorage.getItem('cp_admin') === '1') jobs.push(adminPullCodes(), adminPullEvents());
    if (sess && sess.code) jobs.push(pullState(sess.code), pullCerts(sess.code));
    return Promise.all(jobs).then(function () {
      if (sess && sess.code) {
        if (sess.key) write('cp_key_' + sess.code, sess.key);
        else if (!raw('cp_key_' + sess.code)) silent(hashKey(sess.code)).then(function (k) { if (k) write('cp_key_' + sess.code, k); });
      }
      window.dispatchEvent(new CustomEvent('cl:sync'));
    }).catch(function (e) { console.warn('[CodeLevel] sync:', e && e.message ? e.message : e); });
  }

  function init() {
    if (!enabled()) return Promise.resolve(false);
    if (ready) return ready;
    ready = (window.supabase ? Promise.resolve() : loadScript(CDN)).then(function () {
      if (!window.supabase || typeof window.supabase.createClient !== 'function') throw new Error('Supabase client unavailable');
      client = window.supabase.createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
      on = true; return hydrate();
    }).then(function () { return true; }).catch(function (e) { console.warn('[CodeLevel] Supabase offline, using local data:', e && e.message ? e.message : e); on = false; return false; });
    return ready;
  }
  function whenReady(cb) { return init().then(function () { try { cb(); } catch (e) { console.error(e); } }); }

  var API = {
    enabled: enabled, init: init, whenReady: whenReady, isMe: isMe,
    refresh: function () { synced = false; return init().then(hydrate); },
    checkCode: function (code) { if (!enabled()) return Promise.resolve(null); return init().then(function () { return silent(rpc('check_code', { p_code: code })); }); },
    useCode: function (code, nick) { if (!enabled()) return Promise.resolve(null); return init().then(function () { return silent(rpc('use_code', { p_code: code, p_nick: nick || null })); }); },
    pushState: function (code, state) { if (!on || !code) return; silent(rpc('save_progress', { p_code: code, p_data: state })); },
    pushProfile: function (code, profile) { if (!on || !code) return; silent(rpc('save_profile', { p_code: code, p_data: profile || {} })); },
    pushCert: function (rec, sess) { if (!on || !rec || !sess) return; silent(rpc('save_certificate', { p_id: rec.id, p_name: sess.nick || 'Learner', p_course: rec.course || sess.course || '', p_date: rec.date, p_code: sess.code })); },
    verifyCert: function (id) { if (!enabled()) return Promise.resolve(null); return silent(rpc('verify_certificate', { p_id: id })); },
    trackEvent: function (ev) { if (!on || !ev) return; silent(rpc('track_event', { p_e: ev.e || 'event', p_p: ev.p || '', p_d: ev.d || {} })); },
    adminLogin: function (code) { if (!enabled()) return Promise.resolve(null); return silent(rpc('admin_login', { p_code: code })); },
    createCodes: function (n, course, note) { if (!enabled()) return Promise.resolve(null); return init().then(function () { if (!on) return null; return rpc('admin_create_codes', { p_code: adminKey(), p_course: course, p_count: n, p_note: note || '' }); }).catch(function (e) { console.warn('[CodeLevel] createCodes:', e && e.message ? e.message : e); return null; }); }
  };
  window.CLBACKEND = API; init();
})();
