(function () {
  var $ = function (id) { return document.getElementById(id); };
  var root = $('lessonRoot');
  var params = new URLSearchParams(location.search);
  var cid = params.get('course');
  var lvl = (parseInt(params.get('level') || '1', 10) || 1) - 1;
  var course = COURSES.filter(function (c) { return c.id === cid; })[0];
  var sess = null; try { sess = JSON.parse(localStorage.getItem('cp_session') || 'null'); } catch (e) { sess = null; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(text) { return text.split('~~~').map(function (part, i) { if (i % 2) return '<pre class="codeblock"><code>' + esc(part.replace(/^\n/, '').replace(/\n$/, '')) + '</code></pre>'; return part.split(/\n\n+/).map(function (par) { par = par.trim(); if (!par) return ''; return '<p>' + esc(par).replace(/\[\[([^\]]+)\]\]/g, '<code>$1</code>').replace(/\n/g, '<br>') + '</p>'; }).join(''); }).join(''); }
  function norm(s) { return String(s).toLowerCase().replace(/[\s'"`;<>\/]/g, ''); }
  function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function load() { var s = null; try { s = JSON.parse(localStorage.getItem('cp_state_' + sess.code) || 'null'); } catch (e) { s = null; } s = s || { start: ymd(new Date()), days: {}, points: 0 }; s.prog = s.prog || {}; s.days = s.days || {}; return s; }
  function save(s) { localStorage.setItem('cp_state_' + sess.code, JSON.stringify(s)); }
  function message(title, text, buttons) { root.innerHTML = '<div class="card"><h2>' + title + '</h2><p class="muted" style="margin:10px 0 18px;font-size:16px">' + text + '</p><div class="row" style="gap:10px">' + buttons + '</div></div>'; }
  if (!sess) return message('Please enter your code', 'You need a code to open this lesson.', '<a class="btn" href="login.html">Enter code</a>');
  if (!course) return message('Course not found', 'This course does not exist.', '<a class="btn" href="dashboard.html">Back to my learning</a>');
  if (sess.courses.indexOf(cid) < 0) return message('This course is not unlocked', 'Your code does not include ' + esc(course.title) + '.', '<a class="btn" href="payment.html?id=' + cid + '">Get this course</a><a class="btn btn2" href="dashboard.html">Back to my learning</a>');
  var data = (typeof LESSONS !== 'undefined') ? LESSONS[cid] : null;
  if (!data || !data[lvl]) return message('Interactive lessons are coming soon', 'The step-by-step lessons for ' + esc(course.title) + ' are being prepared. You can use the PDF notes in the meantime.', '<a class="btn" href="dashboard.html#notes">Open the notes</a><a class="btn btn2" href="dashboard.html">Back to my learning</a>');
  var state = load(), passed = state.prog[cid] || 0;
  if (lvl > passed) return message('This level is locked', 'Finish Level ' + (passed + 1) + ' first.', '<a class="btn" href="lesson.html?course=' + cid + '&level=' + (passed + 1) + '">Go to Level ' + (passed + 1) + '</a>');
  var level = data[lvl], ti = 0, qi = 0, used = []; var total = level.topics.length;
  function header() { return '<p class="muted">' + esc(course.title) + ' &middot; Level ' + (lvl + 1) + ' of ' + course.levels.length + '</p><h1 style="font-size:30px;margin:4px 0 14px">' + esc(level.title) + '</h1><div class="bar" style="margin-bottom:6px"><i style="width:' + Math.round(ti / total * 100) + '%"></i></div><p class="muted" style="margin-bottom:18px">Topic ' + Math.min(ti + 1, total) + ' of ' + total + '</p>'; }
  function showTopic() { var t = level.topics[ti]; root.innerHTML = header() + '<div class="card lesson"><h2 style="margin-bottom:10px">' + esc(t.title) + '</h2>' + fmt(t.body) + '<div style="margin-top:20px"><a class="btn" href="#" id="nextBtn">Next &rarr;</a></div></div>'; $('nextBtn').addEventListener('click', function (e) { e.preventDefault(); qi = 0; used = [0]; showQuestion(); }); window.scrollTo(0, 0); }
  function showQuestion() { var t = level.topics[ti], q = t.qs[qi]; root.innerHTML = header() + '<div class="card lesson"><span class="tag warn">Quick question</span><h2 style="margin:10px 0 6px">' + esc(q.q) + '</h2><p class="muted" style="margin-bottom:12px">Question ' + (qi + 1) + ' of ' + t.qs.length + ' ? type your answer in the box.</p><input id="ans" placeholder="Your answer" autocomplete="off"><div style="margin-top:14px"><a class="btn" href="#" id="checkBtn">Check answer</a></div><p id="fb" style="margin-top:14px;font-weight:700"></p><div id="actions" class="row" style="gap:10px;margin-top:6px"></div></div>'; $('ans').focus(); $('ans').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('checkBtn').click(); }); $('checkBtn').addEventListener('click', function (e) { e.preventDefault(); check(q); }); }
  function check(q) {
    var v = $('ans').value; if (!v.trim()) { $('fb').style.color = '#991B1B'; $('fb').textContent = 'Please type an answer first.'; return; }
    var ok = q.answers.some(function (a) { return norm(a) === norm(v); });
    if (ok) {
      var lastQ = qi + 1 >= level.topics[ti].qs.length; $('fb').style.color = '#166534'; $('fb').textContent = 'Correct! Well done.'; $('ans').disabled = true; $('checkBtn').style.display = 'none';
      $('actions').innerHTML = '<a class="btn" href="#" id="contBtn">' + (lastQ ? (ti + 1 < total ? 'Next topic &rarr;' : 'Finish level') : 'Next question &rarr;') + '</a>';
      $('contBtn').addEventListener('click', function (e) { e.preventDefault(); if (!lastQ) { qi++; used.push(qi); showQuestion(); return; } ti++; if (ti >= total) complete(); else showTopic(); });
    } else {
      $('fb').style.color = '#991B1B'; $('fb').textContent = 'Not quite. Choose what you want to do:';
      $('actions').innerHTML = '<a class="btn" href="#" id="againBtn">Try again</a><a class="btn btn2" href="#" id="otherBtn">Another easy question</a><a class="btn btn2" href="#" id="leaveBtn">Leave this level</a>';
      $('againBtn').addEventListener('click', function (e) { e.preventDefault(); $('ans').value = ''; $('ans').focus(); $('fb').textContent = ''; $('actions').innerHTML = ''; });
      $('otherBtn').addEventListener('click', function (e) { e.preventDefault(); var t = level.topics[ti], next = -1, i; for (i = 0; i < t.qs.length; i++) if (used.indexOf(i) < 0) { next = i; break; } if (next < 0) { used = []; next = (qi + 1) % t.qs.length; } used.push(next); qi = next; showQuestion(); });
      $('leaveBtn').addEventListener('click', function (e) { e.preventDefault(); location.href = 'dashboard.html'; });
    }
  }
  function complete() {
    var s = load(), firstTime = lvl === (s.prog[cid] || 0); if (firstTime) { s.prog[cid] = lvl + 1; s.points = (s.points || 0) + 80; } s.days[ymd(new Date())] = 1; var courseDone = lvl + 1 >= course.levels.length;
    if (window.CL && courseDone) CL.ensureCert(sess, s, cid); save(s); var more = !courseDone && data[lvl + 1];
    if (window.CL) { CL.saveProfile(sess, s); CL.track('lesson_complete', { course: cid, level: lvl + 1 }); if (courseDone) CL.track('course_complete', { course: cid }); }
    root.innerHTML = '<div class="card" style="text-align:center;padding:40px 24px"><span class="tag pass">' + (courseDone ? 'Course complete' : 'Level complete') + '</span><h1 style="font-size:32px;margin:14px 0 8px">' + (courseDone ? 'You finished ' + esc(course.title) + '!' : 'Level ' + (lvl + 1) + ' passed!') + '</h1><p class="muted" style="font-size:16px;margin-bottom:22px">' + (firstTime ? 'You earned 80 points.' : 'You have already earned the points for this level.') + (courseDone ? ' All levels are now open.' : '') + '</p><div class="row" style="gap:10px;justify-content:center">' + (more ? '<a class="btn" href="lesson.html?course=' + cid + '&level=' + (lvl + 2) + '">Next level &rarr;</a>' : '') + (courseDone ? '<a class="btn" href="certificate.html?course=' + cid + '">View certificate</a>' : '') + '<a class="btn btn2" href="dashboard.html">Back to my learning</a></div></div>';
    window.scrollTo(0, 0);
  }
  showTopic();
})();
