(function () {
  var B = document.body.dataset, page = B.page, base = B.base || '';
  var $ = function (id) { return document.getElementById(id); };
  function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  var home = page === 'home' ? 'index.html' : '../index.html';
  var safe = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var CL = {};
  CL.read = function (key, fallback) { try { var v = JSON.parse(localStorage.getItem(key) || 'null'); return v || fallback; } catch (e) { return fallback; } };
  CL.write = function (key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} };
  CL.certId = function (code, cid) { var s = String(code) + ':' + cid, h = 0, i; for (i = 0; i < s.length; i++) h = ((h * 31) + s.charCodeAt(i)) >>> 0; return 'CL-' + String(code).slice(0, 4).toUpperCase() + '-' + String(cid).toUpperCase() + '-' + h.toString(36).toUpperCase().slice(0, 5); };
  CL.profiles = function () { return CL.read('cp_profiles', {}); };
  CL.profileList = function () { var p = CL.profiles(); return Object.keys(p).map(function (k) { var x = p[k]; x.code = k; return x; }); };
  CL.streak = function (state) { var n = 0, i, d; for (i = 0; i < 365; i++) { d = new Date(); d.setDate(d.getDate() - i); if (state.days && state.days[ymd(d)]) n++; else break; } return n; };
  CL.saveProfile = function (sess, state) {
    if (!sess || !sess.code) return;
    var p = CL.profiles(), levels = 0, k, per = {}, old = p[sess.code] || {};
    for (k in (state.prog || {})) { levels += state.prog[k] || 0; per[k] = state.prog[k] || 0; }
    p[sess.code] = { nick: sess.nick || 'Learner', points: state.points || 0, levels: levels, streak: CL.streak(state), courses: (sess.courses || []).length, updated: Date.now(), perCourse: per, key: old.key || old.code || sess.key || sess.code };
    CL.write('cp_profiles', p);
    if (window.CLBACKEND && window.CLBACKEND.pushProfile) window.CLBACKEND.pushProfile(sess.code, p[sess.code]);
    if (window.CLBACKEND && window.CLBACKEND.pushState) window.CLBACKEND.pushState(sess.code, state);
    return p;
  };
  CL.ensureCert = function (sess, state, cid) {
    if (!sess || !state) return null;
    state.certs = state.certs || {};
    var rec = state.certs[cid], reg;
    if (!rec) { rec = { id: CL.certId(sess.code, cid), date: ymd(new Date()) }; state.certs[cid] = rec; }
    reg = CL.read('cp_certs', {});
    if (!reg[rec.id]) { reg[rec.id] = { name: sess.nick || 'Learner', course: cid, date: rec.date, code: sess.code }; CL.write('cp_certs', reg); }
    if (window.CLBACKEND && window.CLBACKEND.pushCert) window.CLBACKEND.pushCert(rec, { nick: sess.nick, code: sess.code, course: cid });
    return rec;
  };
  CL.setMeta = function (name, content, prop) { var sel = (prop ? 'meta[property="' : 'meta[name="') + name + '"]'; var el = document.querySelector(sel); if (!el) { el = document.createElement('meta'); if (prop) el.setAttribute('property', name); else el.setAttribute('name', name); document.head.appendChild(el); } el.setAttribute('content', content); };
  CL.setCanonical = function (url) { if (!SITE.url) return; var el = document.querySelector('link[rel="canonical"]'); if (!el) { el = document.createElement('link'); el.rel = 'canonical'; document.head.appendChild(el); } el.href = url; };
  CL.track = function (name, params) { if (typeof window.trackEvent === 'function') window.trackEvent(name, params || {}); };
  window.CL = CL;
  CL.setCanonical(SITE.url + location.pathname + location.search);

  var sess0 = null; try { sess0 = JSON.parse(localStorage.getItem('cp_session') || 'null'); } catch (err) { sess0 = null; }
  var nav = document.querySelector('.nav');
  if (nav && page !== 'admin' && page !== 'adminlogin') {
    nav.setAttribute('aria-label', 'Main navigation');
    nav.innerHTML = '<a class="logo" href="' + home + '">' + SITE.brand + '</a>' +
      '<button class="nav-toggle" id="navToggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span></button>' +
      '<div class="row nav-links" id="navLinks" style="gap:28px"><a class="muted" href="' + home + '">Home</a><a class="muted" href="' + base + 'courses.html">Courses</a><a class="muted" href="' + base + 'classes.html">Classes</a><a class="muted" href="' + base + 'dashboard.html">My Learning</a><a class="muted" href="' + base + 'leaderboard.html">Leaderboard</a><a class="muted" href="#contact">Contact</a></div>' +
      (sess0 ? '<a class="btn" href="' + base + 'dashboard.html">Hi, ' + safe(sess0.nick) + '</a>' : '<a class="btn" href="' + base + 'login.html">Enter code</a>');
    var navToggle = $('navToggle'), navLinks = $('navLinks');
    if (navToggle && navLinks) {
      var closeNav = function () { navLinks.classList.remove('open'); navToggle.classList.remove('on'); navToggle.setAttribute('aria-expanded', 'false'); navToggle.setAttribute('aria-label', 'Open menu'); };
      navToggle.addEventListener('click', function () { var open = navLinks.classList.toggle('open'); navToggle.classList.toggle('on', open); navToggle.setAttribute('aria-expanded', open ? 'true' : 'false'); navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); });
      navLinks.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeNav(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
      window.addEventListener('resize', function () { if (window.innerWidth > 760) closeNav(); });
    }
  }
  if (page !== 'admin' && page !== 'adminlogin') {
    var foot = document.createElement('footer');
    foot.className = 'site-footer'; foot.id = 'contact';
    foot.innerHTML = '<div class="fwrap">' +
      '<div><div class="flogo">' + SITE.brand + '</div><p>Learn level by level at your own pace. practical courses, live classes, quizzes, notes and certificates.</p></div>' +
      '<div><h4>Learn</h4><a href="' + home + '">Home</a><a href="' + base + 'courses.html">Courses</a><a href="' + base + 'classes.html">Classes</a><a href="' + base + 'dashboard.html">My Learning</a><a href="' + base + 'leaderboard.html">Leaderboard</a><a href="' + base + 'verify.html">Verify certificate</a></div>' +
      '<div><h4>Help</h4><a href="' + base + 'faq.html">FAQ</a><a href="mailto:' + SITE.email + '">' + SITE.email + '</a><a href="tel:' + SITE.phone + '">' + SITE.phoneShow + '</a><a href="' + waLink('Hello, I have a question.') + '" target="_blank" rel="noopener">Chat on WhatsApp</a></div>' +
      '<div><h4>Legal</h4><a href="' + base + 'privacy.html">Privacy Policy</a><a href="' + base + 'terms.html">Terms of Service</a><a href="' + base + 'faq.html">Common questions</a></div>' +
      '<div><h4>Payment</h4><p>NayaPay<br>SadaPay<br>JazzCash</p></div></div>' +
      '<div class="fbar">&copy; ' + new Date().getFullYear() + ' ' + SITE.brand + '. All rights reserved. <span style="margin:0 8px">?</span><a href="' + base + 'privacy.html" style="display:inline;color:#A5B4D0">Privacy</a> <span style="margin:0 8px">?</span><a href="' + base + 'terms.html" style="display:inline;color:#A5B4D0">Terms</a></div>';
    document.body.appendChild(foot);
  }

  document.addEventListener('click', function (e) {
    var t = e.target, txt = t && t.dataset ? t.dataset.copy : '';
    if (!txt) return; e.preventDefault();
    var fallback = function () { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e2) {} document.body.removeChild(ta); };
    try { navigator.clipboard.writeText(txt).catch(fallback); } catch (err) { fallback(); }
    var old = t.textContent; t.textContent = 'Copied'; setTimeout(function () { t.textContent = old; }, 1500);
  });

  if (page === 'home' || page === 'courses') {
    if ($('courseGrid')) $('courseGrid').innerHTML = COURSES.map(function (c) {
      var liveTag = (typeof LIVE_COURSES !== 'undefined' && LIVE_COURSES[c.id]) ? '<span class="tag pass" style="position:absolute;top:10px;left:10px">Live</span>' : '';
      return '<div class="card"><div style="position:relative;margin-bottom:16px"><img src="' + (page === 'home' ? 'Images/' : '../Images/') + c.id + '.svg" alt="' + safe(c.title) + '" style="width:100%;height:auto;display:block;border-radius:10px">' + (c.hot ? '<span class="tag warn" style="position:absolute;top:10px;right:10px">Trending</span>' : '') + liveTag + '</div><h3>' + safe(c.title) + '</h3><p class="muted" style="margin:6px 0 16px">' + c.levels.length + ' levels ? quizzes ? certificate' + (liveTag ? ' ? live' : '') + '</p><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><b>' + rs(c.price) + '</b><a class="btn" href="' + base + 'course.html?id=' + c.id + '">View course</a></div></div>';
    }).join('');
  }

  if (page === 'home' && $('sliderStage')) {
    var featured = COURSES.filter(function (c) { return c.hot; }).slice(0, 8);
    if (!featured.length) featured = COURSES.slice(0, 8);
    var stage = $('sliderStage'), dotsWrap = $('sliderDots'), prev = $('sliderPrev'), next = $('sliderNext');
    featured.forEach(function (c, i) {
      var slide = document.createElement('div');
      slide.className = 'slide' + (i === 0 ? ' is-active' : '');
      slide.innerHTML = '<img class="slide-img" src="Images/' + c.id + '.svg" alt="' + safe(c.title) + '" loading="eager">' +
        '<div class="slide-copy"><div><span class="slide-kicker">Featured course</span><h3 class="slide-title">' + safe(c.title) + '</h3><p class="slide-desc">' + safe(c.desc) + '</p></div><div class="slide-bottom"><span class="slide-price">' + rs(c.price) + '</span><a class="btn" href="Html/course.html?id=' + c.id + '">View course</a></div></div>';
      stage.insertBefore(slide, next);
      var dot = document.createElement('button');
      dot.type = 'button'; dot.className = 'slider-dot' + (i === 0 ? ' is-active' : '');
      dot.setAttribute('aria-label', 'Show ' + c.title);
      dot.addEventListener('click', function () { go(i, true); });
      dotsWrap.appendChild(dot);
    });
    var slides = stage.querySelectorAll('.slide'), dots = dotsWrap.querySelectorAll('.slider-dot'), idx = 0, timer = null;
    function paint(n) {
      Array.prototype.forEach.call(slides, function (s, i) { s.classList.toggle('is-active', i === n); });
      Array.prototype.forEach.call(dots, function (d, i) { d.classList.toggle('is-active', i === n); });
    }
    function go(n, manual) { idx = (n + slides.length) % slides.length; paint(idx); if (manual) restart(); }
    function restart() { if (timer) clearInterval(timer); timer = setInterval(function () { go(idx + 1, false); }, 4000); }
    prev.addEventListener('click', function () { go(idx - 1, true); });
    next.addEventListener('click', function () { go(idx + 1, true); });
    var slider = $('heroSlider');
    slider.addEventListener('mouseenter', function () { if (timer) clearInterval(timer); });
    slider.addEventListener('mouseleave', restart);
    restart();
  }

  if (page === 'course') {
    var id = new URLSearchParams(location.search).get('id'); if (!id) { location.replace('courses.html'); return; }
    var c = COURSES.filter(function (x) { return x.id === id; })[0]; if (!c) { location.replace('courses.html'); return; }
    document.title = c.title + ' | ' + SITE.brand;
    CL.setMeta('description', c.desc + ' Learn ' + c.title + ' online at ' + SITE.brand + ' with five levels, quizzes, notes and a certificate.');
    CL.setCanonical(SITE.url + location.pathname + '?id=' + c.id);
    $('cTitle').textContent = c.title; $('cDesc').textContent = c.desc; $('cImg').src = '../Images/' + c.id + '.svg'; $('cImg').alt = c.title; $('cPrice').textContent = rs(c.price);
    if (c.hot) $('cHot').style.display = 'inline-block';
    var enrolled = false, passed = 0;
    try { var sessC = JSON.parse(localStorage.getItem('cp_session') || 'null'); if (sessC && sessC.courses && sessC.courses.indexOf(c.id) > -1) { enrolled = true; var stC = JSON.parse(localStorage.getItem('cp_state_' + sessC.code) || 'null'); passed = Math.min((stC && stC.prog && stC.prog[c.id]) || 0, c.levels.length); } } catch (err) {}
    $('cLevels').innerHTML = c.levels.map(function (l, i) { var tagCls = 'lock', tagTxt = 'Locked'; if (enrolled) { if (i < passed) { tagCls = 'pass'; tagTxt = 'Passed'; } else if (i === passed) { tagCls = 'warn'; tagTxt = 'In progress'; } } else if (i === 0) { tagCls = 'pass'; tagTxt = 'Open'; } return '<div class="row" style="justify-content:space-between;padding:12px 0;border-bottom:1px solid #DCE6F7"><span>Level ' + (i + 1) + ' ? ' + safe(l) + '</span><span class="tag ' + tagCls + '">' + tagTxt + '</span></div>'; }).join('');
    var liveEnabled = (typeof LIVE_COURSES !== 'undefined' && LIVE_COURSES[c.id]);
    var liveBox = $('cLive');
    if (liveBox && liveEnabled) {
      liveBox.style.display = 'block';
      $('cLiveText').textContent = enrolled ? 'Aap is course mein enrolled hain. Live session schedule ke liye WhatsApp par rabta karein.' : 'Live section available hai. Agar aapne payment nahi ki, to WhatsApp par agent se rabta karein ? wo aapko payment aur timing guide karega.';
      $('cLiveWa').href = waLiveLink(c.title);
      $('cLiveWa').textContent = enrolled ? 'Get live schedule on WhatsApp' : 'Contact WhatsApp agent for live class';
    }
    if (enrolled) { var allDone = passed >= c.levels.length; $('cBuy').textContent = allDone ? 'Course complete' : (passed === 0 ? 'Start Level 1' : 'Continue Level ' + (passed + 1)); $('cBuy').href = allDone ? 'dashboard.html' : 'lesson.html?course=' + c.id + '&level=' + (passed + 1); $('cNotes').style.display = 'block'; $('cNotes').href = 'notes.html?course=' + c.id; if (allDone) { $('cCert').style.display = 'block'; $('cCert').href = 'certificate.html?course=' + c.id; } }
    else { $('cBuy').href = 'payment.html?id=' + c.id; }
  }

  if (page === 'payment') {
    var pid = new URLSearchParams(location.search).get('id'); var pc = COURSES.filter(function (x) { return x.id === pid; })[0]; if (!pc) { location.replace('courses.html'); return; }
    document.title = 'Payment ? ' + pc.title + ' | ' + SITE.brand;
    $('pImg').src = '../Images/' + pc.id + '.svg'; $('pImg').alt = pc.title; $('pTitle').textContent = pc.title; $('pDesc').textContent = pc.desc; $('pPrice').textContent = rs(pc.price);
    var method = 'nayapay';
    function wa() { var pm = PAY[method] || PAY.nayapay; $('pWa').href = waLink('Hello, I have paid ' + rs(pc.price) + ' via ' + pm.name + ' for ' + pc.title + '. Here is my payment screenshot.'); }
    $('pWaNum').textContent = SITE.phoneShow; $('pCopyWa').dataset.copy = SITE.phone; wa();
    Array.prototype.forEach.call(document.querySelectorAll('.pm'), function (el) { el.addEventListener('click', function () { method = el.dataset.m; Array.prototype.forEach.call(document.querySelectorAll('.pm'), function (x) { x.classList.toggle('on', x === el); }); var p = PAY[method]; $('payInfo').innerHTML = 'Send <b>' + rs(pc.price) + '</b> via ' + safe(p.name) + ' to this number: <b style="white-space:nowrap">' + safe(p.number) + '</b><a href="#" class="copy" data-copy="' + safe(p.raw || p.number) + '">Copy</a><br>Account name: <b>' + safe(p.title) + '</b>'; $('payBox').style.display = 'block'; wa(); }); });
    var first = document.querySelector('.pm'); if (first) first.click();
  }

  function codeList() { return JSON.parse(localStorage.getItem('cp_codes') || '[]'); }
  if (page === 'enter') {
    $('eWa').href = waLink('Hello, I would like to get a course code.');
    $('eCode').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('eBtn').click(); });
    $('eNick').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('eBtn').click(); });
    $('eCode').addEventListener('input', function () { if ($('eNickWrap').style.display !== 'none') { $('eNickWrap').style.display = 'none'; $('eNick').value = ''; $('eBtn').textContent = 'Enter'; $('eMsg').textContent = ''; } });
    function finishLogin(code, nick, courses, backendCode) {
      var list = codeList(), i, entry = null; for (i = 0; i < list.length; i++) if (list[i].code === code) entry = list[i];
      if (entry && !entry.used) { entry.used = true; entry.usedAt = Date.now(); localStorage.setItem('cp_codes', JSON.stringify(list)); }
      var sess = { code: code, nick: nick, courses: courses };
      if (backendCode && backendCode.key) { sess.key = backendCode.key; try { localStorage.setItem('cp_key_' + code, backendCode.key); } catch (e) {} }
      localStorage.setItem('cp_session', JSON.stringify(sess));
      var st0 = CL.read('cp_state_' + code, null) || { start: ymd(new Date()), days: {}, points: 0, prog: {} };
      st0.days = st0.days || {}; st0.prog = st0.prog || {}; st0.days[ymd(new Date())] = 1; CL.write('cp_state_' + code, st0);
      CL.saveProfile({ code: code, nick: nick, courses: courses }, st0); CL.track('login', { courses: courses.length }); location.href = 'dashboard.html';
    }
    $('eBtn').addEventListener('click', function (e) {
      e.preventDefault();
      var code = $('eCode').value.trim().toUpperCase(), msg = $('eMsg'), courses = DEMO_CODES[code], entry = null, list = codeList(), i;
      if (!courses) { for (i = 0; i < list.length; i++) if (list[i].code === code) entry = list[i]; if (entry && !(!entry.used && Date.now() > entry.expires)) courses = [entry.course]; else entry = null; }
      if (!courses) {
        if (window.CLBACKEND && window.CLBACKEND.enabled && window.CLBACKEND.enabled()) {
          $('eBtn').disabled = true; msg.style.color = '#5B6B80'; msg.textContent = 'Checking code...';
          window.CLBACKEND.checkCode(code).then(function (res) {
            $('eBtn').disabled = false;
            if (!res || !res.ok || !res.courses || !res.courses.length) { $('eNickWrap').style.display = 'none'; $('eBtn').textContent = 'Enter'; msg.style.color = '#991B1B'; msg.textContent = 'This code is invalid or has expired. To get a new code, tap the WhatsApp button below.'; return; }
            var nick = localStorage.getItem('cp_nick_' + code);
            if (!nick && $('eNickWrap').style.display === 'none') { $('eNickWrap').style.display = 'block'; $('eBtn').textContent = 'Continue'; msg.style.color = '#5B6B80'; msg.textContent = 'Choose a nickname to finish setting up your account.'; $('eNick').focus(); return; }
            nick = nick || $('eNick').value.trim();
            if (!/^[A-Za-z0-9_]{3,20}$/.test(nick) || /admin/i.test(nick)) { msg.style.color = '#991B1B'; msg.textContent = 'Nickname must be 3 to 20 letters, numbers or underscore (no "admin").'; $('eNick').focus(); return; }
            localStorage.setItem('cp_nick_' + code, nick); msg.textContent = 'Signing in...';
            window.CLBACKEND.useCode(code, nick).then(function (used) { if (!used || !used.ok) { msg.style.color = '#991B1B'; msg.textContent = 'This code could not be used.'; return; } finishLogin(code, nick, res.courses, used); });
          }).catch(function () { $('eBtn').disabled = false; msg.style.color = '#991B1B'; msg.textContent = 'Network error. Try again.'; });
          return;
        }
        $('eNickWrap').style.display = 'none'; $('eBtn').textContent = 'Enter'; msg.style.color = '#991B1B'; msg.textContent = 'This code is invalid or has expired. To get a new code, tap the WhatsApp button below.'; return;
      }
      var nick = localStorage.getItem('cp_nick_' + code);
      if (!nick) {
        if ($('eNickWrap').style.display === 'none') { $('eNickWrap').style.display = 'block'; $('eBtn').textContent = 'Continue'; msg.style.color = '#5B6B80'; msg.textContent = 'Choose a nickname to finish setting up your account.'; $('eNick').focus(); return; }
        nick = $('eNick').value.trim();
        if (!/^[A-Za-z0-9_]{3,20}$/.test(nick) || /admin/i.test(nick)) { msg.style.color = '#991B1B'; msg.textContent = 'Nickname must be 3 to 20 letters, numbers or underscore (no "admin").'; $('eNick').focus(); return; }
        localStorage.setItem('cp_nick_' + code, nick);
      }
      finishLogin(code, nick, courses, null);
    });
  }


  if (page === 'classes') {
    var grid = $('classGrid'), detail = $('classDetail'), selected = null, selectedType = null;
    function renderClasses() {
      var classCards = CLASSES.map(function (cl) {
        return '<div class="card" style="cursor:pointer;border:2px solid ' + (selectedType==="class" && selected && selected.id===cl.id ? '#2563EB' : '#DCE6F7') + '" data-cl="' + cl.id + '" data-type="class">' +
          '<span class="tag warn">Live Class</span><h3 style="margin:10px 0 6px">' + safe(cl.title) + '</h3>' +
          '<p class="muted" style="margin:0 0 14px">' + cl.subjects.length + ' subjects ? Live support</p>' +
          '<div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:22px;color:#2563EB">' + rs(cl.price) + '</b><span class="btn btn2">Select</span></div></div>';
      }).join('');
      var courseCards = COURSES.map(function (c) {
        return '<div class="card" style="cursor:pointer;border:2px solid ' + (selectedType==="course" && selected && selected.id===c.id ? '#2563EB' : '#DCE6F7') + '" data-cl="' + c.id + '" data-type="course">' +
          '<span class="tag pass">Live Course</span><h3 style="margin:10px 0 6px">' + safe(c.title) + '</h3>' +
          '<p class="muted" style="margin:0 0 14px">' + c.levels.length + ' levels ? Live support</p>' +
          '<div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:22px;color:#2563EB">' + rs(c.price) + '</b><span class="btn btn2">Select</span></div></div>';
      }).join('');
      grid.innerHTML = '<div style="grid-column:1/-1"><h3 style="margin:6px 0 2px">School / College Classes</h3><p class="muted">9th to 2nd Year live classes</p></div>' + classCards +
        '<div style="grid-column:1/-1;margin-top:8px"><h3 style="margin:6px 0 2px">Tech Courses Live</h3><p class="muted">Sab courses live classes ke sath available hain</p></div>' + courseCards;
      Array.prototype.forEach.call(grid.querySelectorAll('[data-cl]'), function (el) {
        el.addEventListener('click', function () { pick(el.getAttribute('data-cl'), el.getAttribute('data-type')); });
      });
    }
    function pick(id, type) {
      selectedType = type;
      selected = (type === 'class' ? CLASSES : COURSES).filter(function (x) { return x.id === id; })[0];
      if (!selected) return;
      renderClasses();
      detail.style.display = 'block';
      $('clBadge').textContent = type === 'class' ? 'Live Class' : 'Live Course';
      $('clTitle').textContent = selected.title;
      $('clDesc').textContent = selected.desc;
      $('clPrice').textContent = rs(selected.price);
      if (type === 'class') {
        $('clSubject').innerHTML = '<option value="">All subjects</option>' + selected.subjects.map(function (s) { return '<option value="' + safe(s) + '">' + safe(s) + '</option>'; }).join('');
        $('clSubjects').innerHTML = selected.subjects.map(function (s) { return '<span class="tag" style="background:#EAF0FF;color:#1D4ED8">' + safe(s) + '</span>'; }).join('');
        $('clSubject').parentElement.style.display = 'block';
        $('clSubjects').previousElementSibling.textContent = 'Subjects included';
      } else {
        $('clSubject').innerHTML = '<option value="">Full course</option>' + selected.levels.map(function (l) { return '<option value="' + safe(l) + '">' + safe(l) + '</option>'; }).join('');
        $('clSubjects').innerHTML = selected.levels.map(function (l) { return '<span class="tag" style="background:#EAF0FF;color:#1D4ED8">' + safe(l) + '</span>'; }).join('');
        $('clSubject').parentElement.style.display = 'block';
        $('clSubject').previousElementSibling.textContent = 'Select level/topic';
        $('clSubjects').previousElementSibling.textContent = 'Course levels';
      }
      updateWa();
      detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function updateWa() {
      var subj = $('clSubject').value || (selectedType === 'class' ? 'All subjects' : 'Full course');
      if (selectedType === 'class') $('clWa').href = waClassLink(selected.title, subj);
      else $('clWa').href = waLiveLink(selected.title + ' (' + subj + ')');
    }
    $('clSubject').addEventListener('change', updateWa);
    renderClasses();
    var pre = new URLSearchParams(location.search).get('id');
    var preType = new URLSearchParams(location.search).get('type') || 'class';
    if (pre) pick(pre, preType);
  }

  if (page === 'adminlogin') {
    $('aBtn').addEventListener('click', function (e) {
      e.preventDefault(); var code = $('aCode').value;
      var allow = function () { sessionStorage.setItem('cp_admin', '1'); sessionStorage.setItem('cp_admin_code', code); location.href = 'admin.html'; };
      var deny = function () { $('aBtn').disabled = false; $('aMsg').textContent = 'Incorrect admin code.'; };
      if (window.CLBACKEND && window.CLBACKEND.enabled && window.CLBACKEND.enabled()) {
        $('aBtn').disabled = true; $('aMsg').textContent = 'Checking...';
        window.CLBACKEND.adminLogin(code).then(function (ok) { if (ok) return allow(); if (code === ADMIN_CODE) return allow(); deny(); }).catch(function () { if (code === ADMIN_CODE) return allow(); deny(); });
        return;
      }
      if (code === ADMIN_CODE) allow(); else deny();
    });
    $('aCode').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('aBtn').click(); });
  }

  if (page === 'admin') {
    if (sessionStorage.getItem('cp_admin') !== '1') { location.replace('admin-login.html'); return; }
    $('aOut').addEventListener('click', function (e) { e.preventDefault(); sessionStorage.removeItem('cp_admin'); location.href = 'admin-login.html'; });
    var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var byId = function (id) { return COURSES.filter(function (x) { return x.id === id; })[0]; };
    var put = function (l) { localStorage.setItem('cp_codes', JSON.stringify(l)); };
    var status = function (x) { return x.used ? 'Used' : Date.now() > x.expires ? 'Expired' : 'Unused'; };
    var cls = { Used: 'pass', Unused: 'warn', Expired: 'bad' };
    var dt = function (t) { return new Date(t).toLocaleDateString('en-GB'); };
    $('aCourse').innerHTML = COURSES.map(function (c) { return '<option value="' + c.id + '">' + esc(c.title) + '</option>'; }).join('');
    function adraw() {
      var l = codeList().reverse(), act = 0, used = 0, rev = 0;
      $('aBody').innerHTML = l.map(function (x) { var st = status(x), c = byId(x.course); if (!c) c = { title: x.course, price: 0 }; if (st === 'Used') { used++; rev += c.price; } else if (st === 'Unused') act++; return '<tr><td><b>' + esc(x.code) + '</b></td><td>' + esc(c.title) + '</td><td>' + esc(x.note || '-') + '</td><td>' + rs(c.price) + '</td><td><span class="tag ' + cls[st] + '">' + st + '</span></td><td>' + dt(x.expires) + '</td></tr>'; }).join('');
      $('aSt').textContent = Math.max(used, CL.profileList().length); $('aEn').textContent = used; $('aRev').textContent = rs(rev); $('aAct').textContent = act;
    }
    function rnd() { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b = new Uint32Array(10), s = '', i; crypto.getRandomValues(b); for (i = 0; i < 10; i++) s += a[b[i] % a.length]; return s; }
    $('aGen').addEventListener('click', function (e) {
      e.preventDefault(); var n = Math.min(Math.max(parseInt($('aCount').value, 10) || 1, 1), 50);
      if (window.CLBACKEND && window.CLBACKEND.enabled && window.CLBACKEND.enabled()) {
        $('aMsg').textContent = 'Creating codes on server...'; $('aGen').disabled = true;
        window.CLBACKEND.createCodes(n, $('aCourse').value, $('aNote').value.trim()).then(function (res) {
          $('aGen').disabled = false;
          var ok = Array.isArray(res) && res.length > 0;
          if (ok) { $('aMsg').textContent = res.length + (res.length === 1 ? ' code' : ' codes') + ' created on server.'; if (window.CLBACKEND.refresh) window.CLBACKEND.refresh().then(function () { adraw(); adrawAnalytics(); }); else adraw(); return; }
          var l = codeList(), i; for (i = 0; i < n; i++) l.push({ code: rnd(), course: $('aCourse').value, note: $('aNote').value.trim(), created: Date.now(), expires: Date.now() + 30 * 86400000, used: false, local: true }); put(l); adraw(); $('aMsg').textContent = n + (n === 1 ? ' code' : ' codes') + ' created locally (server unavailable).';
        }).catch(function () { $('aGen').disabled = false; var l = codeList(), i; for (i = 0; i < n; i++) l.push({ code: rnd(), course: $('aCourse').value, note: $('aNote').value.trim(), created: Date.now(), expires: Date.now() + 30 * 86400000, used: false, local: true }); put(l); adraw(); $('aMsg').textContent = n + (n === 1 ? ' code' : ' codes') + ' created locally (server unavailable).'; });
        return;
      }
      var l = codeList(), i; for (i = 0; i < n; i++) l.push({ code: rnd(), course: $('aCourse').value, note: $('aNote').value.trim(), created: Date.now(), expires: Date.now() + 30 * 86400000, used: false }); put(l); adraw(); $('aMsg').textContent = n + (n === 1 ? ' code' : ' codes') + ' created. Each can be used for the first time within 30 days.';
    });
    window.addEventListener('cl:sync', function () { adraw(); adrawAnalytics(); });
    if (window.CLBACKEND && window.CLBACKEND.whenReady) window.CLBACKEND.whenReady(function () { adraw(); adrawAnalytics(); });
    function adrawAnalytics() {
      var ev = []; try { ev = JSON.parse(localStorage.getItem('cp_analytics') || '[]'); } catch (e) { ev = []; } if (!Array.isArray(ev)) ev = [];
      var views = ev.filter(function (x) { return x && x.e === 'page_view'; }); $('aViews').textContent = views.length + ' page views ? ' + ev.length + ' events';
      var counts = {}; views.forEach(function (x) { if (x.p) counts[x.p] = (counts[x.p] || 0) + 1; });
      var top = Object.keys(counts).map(function (k) { return [k, counts[k]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 6);
      $('aTopPages').innerHTML = top.length ? top.map(function (row) { return '<div class="row" style="justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid #ECE8FA"><span class="muted" style="word-break:break-all">' + esc(row[0]) + '</span><b>' + row[1] + '</b></div>'; }).join('') : '<p class="muted">No page views yet.</p>';
      var recent = ev.slice(-12).reverse(); $('aEvents').innerHTML = recent.length ? recent.map(function (x) { var t = x && x.t ? new Date(x.t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : ''; return '<div class="row" style="justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid #ECE8FA"><span style="min-width:0"><b>' + esc(x.e || '') + '</b> <span class="muted" style="word-break:break-all">' + esc(x.p || '') + '</span></span><span class="muted" style="white-space:nowrap">' + t + '</span></div>'; }).join('') : '<p class="muted">No events yet.</p>';
    }
    adraw(); adrawAnalytics();
  }

  if (page === 'dashboard') {
    var sess = JSON.parse(localStorage.getItem('cp_session') || 'null');
    if (!sess) { location.replace('login.html'); return; }
    var mine = COURSES.filter(function (x) { return sess.courses.indexOf(x.id) > -1; });
    if (!mine.length) { localStorage.removeItem('cp_session'); location.replace('login.html'); return; }
    var K = 'cp_state_' + sess.code;
    var s = JSON.parse(localStorage.getItem(K) || 'null') || { start: ymd(new Date()), days: {}, points: 0 };
    if (!s.prog) { s.prog = {}; if (s.passed) s.prog.web = s.passed; }
    if (!s.course || sess.courses.indexOf(s.course) < 0) s.course = mine[0].id;
    s.days[ymd(new Date())] = 1;
    function save() { localStorage.setItem(K, JSON.stringify(s)); }
    function cur() { return COURSES.filter(function (x) { return x.id === s.course; })[0] || mine[0]; }
    $('dSelect').innerHTML = mine.map(function (c) { return '<option value="' + c.id + '">' + safe(c.title) + '</option>'; }).join('');
    function draw() {
      var course = cur(), n = course.levels.length, passed = s.prog[course.id] || 0, total = 0, att = '', streak = 0, i, d, k;
      for (k in s.prog) total += s.prog[k];
      for (i = 13; i >= 0; i--) { d = new Date(); d.setDate(d.getDate() - i); k = ymd(d); att += k < s.start ? '<span class="sq lock">-</span>' : s.days[k] ? '<span class="sq pass">P</span>' : '<span class="sq bad">A</span>'; }
      for (i = 0; i < 365; i++) { d = new Date(); d.setDate(d.getDate() - i); if (s.days[ymd(d)]) streak++; else break; }
      $('dSelect').value = course.id; $('dImg').src = '../Images/' + course.id + '.svg'; $('dImg').alt = course.title;
      $('dAtt').innerHTML = att; $('lbPts').textContent = s.points; $('lbPass').textContent = total; $('lbStreak').textContent = streak;
      CL.saveProfile(sess, s);
      var ranked = CL.profileList().sort(function (a, b) { return (b.points - a.points) || (b.levels - a.levels) || (b.streak - a.streak) || (a.nick > b.nick ? 1 : -1); });
      var myRank = 0, ri; for (ri = 0; ri < ranked.length; ri++) if (ranked[ri].code === sess.code || (CL.isMe && CL.isMe(ranked[ri], sess))) { myRank = ri + 1; break; }
      $('dRank').textContent = ranked.length ? 'You are #' + myRank + ' of ' + ranked.length + ' learners on this device.' : 'No scores yet.';
      $('dLb').innerHTML = ranked.slice(0, 3).map(function (x, i) { var medal = i === 0 ? '??' : i === 1 ? '??' : '??'; return '<div class="row" style="justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #ECE8FA' + ((x.code === sess.code || (CL.isMe && CL.isMe(x, sess))) ? ';font-weight:700' : '') + '"><span>' + medal + ' ' + safe(x.nick) + '</span><span class="muted">' + x.points + ' pts</span></div>'; }).join('') || '<p class="muted">Pass a level to appear here.</p>';
      $('dCourse').textContent = course.title + ' ? Level ' + Math.min(passed + 1, n) + ' of ' + n;
      $('dBar').style.width = (passed / n * 100) + '%';
      $('dLevels').innerHTML = course.levels.map(function (l, i) { return i < passed ? '<span class="tag pass">Level ' + (i + 1) + ' Passed</span>' : i === passed ? '<span class="tag warn">Level ' + (i + 1) + ' In progress</span>' : '<span class="tag lock">Level ' + (i + 1) + ' Locked</span>'; }).join('');
      var notes = (typeof NOTES !== 'undefined' && NOTES[course.id]) || [];
      var online = '<div class="row" style="justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #ECE8FA"><span style="font-weight:600">' + safe(course.title) + ' notes</span><span class="row" style="gap:8px"><a class="btn" href="notes.html?course=' + course.id + '">Read notes</a></span></div>';
      $('dNotes').innerHTML = online + notes.map(function (x) { var url = '../Notes/' + encodeURIComponent(x.file); return '<div class="row" style="justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #ECE8FA"><span style="font-weight:600">' + safe(x.title) + '</span><span class="row" style="gap:8px"><a class="btn btn2" href="' + url + '" target="_blank" rel="noopener">Open PDF</a><a class="btn btn2" href="' + url + '" download>Download</a></span></div>'; }).join('');
      $('dBtn').textContent = passed >= n ? 'Course complete' : (passed === 0 ? 'Start Level 1' : 'Continue Level ' + (passed + 1));
      $('dBtn').href = passed >= n ? '#notes' : 'lesson.html?course=' + course.id + '&level=' + (passed + 1);
      if (passed >= n) { $('dCert').style.display = 'inline-block'; $('dCert').href = 'certificate.html?course=' + course.id; } else { $('dCert').style.display = 'none'; }
      var finished = mine.filter(function (x) { return (s.prog[x.id] || 0) >= x.levels.length; }).length;
      if ($('dAllCerts')) $('dAllCerts').style.display = finished ? 'inline-block' : 'none';
    }
    $('dSelect').addEventListener('change', function () { s.course = this.value; save(); draw(); });
    $('dName').textContent = sess.nick; $('dAccNick').textContent = sess.nick; $('dAccCode').textContent = sess.code.slice(0, 4) + '??????'; $('dAccCnt').textContent = mine.length;
    $('dOut').addEventListener('click', function (e) { e.preventDefault(); localStorage.removeItem('cp_session'); location.href = 'login.html'; });
    save(); draw();
  }
})();
