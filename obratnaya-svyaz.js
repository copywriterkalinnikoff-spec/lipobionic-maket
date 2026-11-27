/* Обратная связь владельцев по макету LIPOBIONIC (27.11.2026).
   Только для макета на согласование, на живой сайт не ставится.
   Под каждым экраном и под каждым ответом в «Частых вопросах» - поле для замечания.
   В интернете (GitHub Pages) замечание уходит в веб-приложение Google Apps Script (аккаунт Google «Vayatel Vitaliy»):
   оно пересылает его в Telegram-группу «LIPOBIONIC - замечания к макету» со ссылкой прямо на это место макета
   и записывает в таблицу Google, откуда макет показывает все замечания под своим экраном - их видит каждый, кто открыл макет.
   Файлы до 20 МБ уходят в группу документами без сжатия, ответом на замечание.
   На этом компьютере (127.0.0.1) замечания и файлы уходят приёмнику priyomnik.py.
   Если связи нет, текст замечания хранится в браузере и отправляется при следующем открытии. */
(function () {
  var GAS_URL = 'https://script.google.com/macros/s/AKfycbwMJO3vbuzp_tCmSuwfXnTyWMBiug0dvrXocvZ3kf6NKdI4U15nSjw6XZW8qfNp17zq/exec';
  var REMOTE = !/^(127\.0\.0\.1|localhost|)$/.test(location.hostname);
  var URL_ = window.LB_FEEDBACK_URL || (REMOTE ? GAS_URL : '/api/feedback');
  var MAX_FILE = 20 * 1024 * 1024;
  var QKEY = 'lb-fb-queue2', AKEY = 'lb-fb-author', SKEY = 'lb-fb-sent';
  var PEOPLE = ['Игорь', 'Никита', 'Пётр'];
  var NOTES = {}, DRAW = {};

  var css = ''
    + '.fb{box-sizing:border-box;max-width:1120px;margin:0 auto;padding:0 24px 28px;font-family:Onest,Arial,sans-serif;color:#1D1D1F;text-align:left;scroll-margin-top:90px}'
    + '.fb-box{border:1px dashed #9fb6d6;border-radius:14px;background:#f5f8fc;padding:14px 16px}'
    + '.fb-top{display:flex;align-items:center;gap:12px;flex-wrap:wrap}'
    + '.fb-lab{font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#386fb5}'
    + '.fb-ttl{font-size:15px;color:#1D1D1F;flex:1 1 220px}'
    + '.fb-open{font:inherit;font-size:15px;font-weight:600;color:#fff;background:#386fb5;border:0;border-radius:999px;padding:9px 18px;cursor:pointer}'
    + '.fb-open:hover{background:#2f5f9c}.fb-open:focus-visible,.fb-send:focus-visible,.fb-who button:focus-visible,.fb-ta:focus-visible{outline:2px solid #386fb5;outline-offset:2px}'
    + '.fb-form{margin-top:12px}.fb-form[hidden]{display:none}'
    + '.fb-who{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 10px;font-size:14px}'
    + '.fb-who span{color:#5b6472}'
    + '.fb-who button{font:inherit;font-size:14px;color:#1D1D1F;background:#fff;border:1px solid #c9d4e3;border-radius:999px;padding:6px 14px;cursor:pointer}'
    + '.fb-who button[aria-pressed="true"]{background:#386fb5;border-color:#386fb5;color:#fff}'
    + '.fb-ta{box-sizing:border-box;display:block;width:100%;min-height:96px;resize:vertical;font:inherit;font-size:16px;line-height:1.45;color:#1D1D1F;background:#fff;border:1px solid #c9d4e3;border-radius:10px;padding:10px 12px}'
    + '.fb-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:10px}'
    + '.fb-send{font:inherit;font-size:15px;font-weight:600;color:#fff;background:#386fb5;border:0;border-radius:999px;padding:9px 20px;cursor:pointer}'
    + '.fb-send[disabled]{opacity:.5;cursor:default}'
    + '.fb-msg{font-size:14px;color:#5b6472}.fb-msg.ok{color:#2b7a3d}.fb-msg.err{color:#b3261e}'
    + '.fb-seen{margin:12px 0 0}.fb-seen[hidden]{display:none}'
    + '.fb-seen-h{font-size:13px;font-weight:600;color:#5b6472}'
    + '.fb-list{margin:2px 0 0;padding:0;list-style:none;font-size:14px;color:#3b4350}'
    + '.fb-list li{background:#fff;border:1px solid #e1e8f1;border-radius:10px;padding:8px 12px;margin-top:6px;white-space:pre-wrap}'
    + '.fb-list li.wait{border-style:dashed}.fb-list i{font-style:normal;color:#5b6472}'
    + '.fb-list b{color:#1D1D1F;font-weight:600}'
    + '.fb-file{display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#386fb5;background:#fff;border:1px solid #386fb5;border-radius:999px;padding:8px 16px;cursor:pointer}'
    + '.fb-file:hover{background:#eaf1fa}.fb-file input{position:absolute;width:1px;height:1px;opacity:0}.fb-file:focus-within{outline:2px solid #386fb5;outline-offset:2px}'
    + '.fb-hint{font-size:13px;color:#5b6472;margin-top:6px}'
    + '.fb-files{margin:8px 0 0;padding:0;list-style:none;font-size:14px}'
    + '.fb-files li{display:flex;align-items:center;gap:8px;margin-top:4px;color:#1D1D1F}'
    + '.fb-files li span{color:#5b6472}'
    + '.fb-files button{font:inherit;font-size:13px;color:#b3261e;background:none;border:0;cursor:pointer;padding:2px 4px}'
    + '.fb.fb-q{max-width:none;padding:14px 0 2px}.fb.fb-q .fb-box{padding:10px 12px;border-radius:12px}'
    + '.fb.fb-q .fb-open{font-size:14px;padding:7px 14px;background:#fff;color:#386fb5;border:1px solid #386fb5}'
    + '.fb.fb-q .fb-open:hover{background:#eaf1fa}'
    + '.fb.fb-hit .fb-box{border:1px solid #386fb5;box-shadow:0 0 0 3px rgba(56,111,181,.22)}'
    + '@media (max-width:600px){.fb{padding:0 16px 22px}.fb-lab{flex-basis:100%}.fb-ttl{font-size:14px;flex-basis:100%}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function stamp(d) { return (d ? new Date(d) : new Date()).toLocaleString('ru-RU', {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit', timeZone:'America/New_York'}); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function anchor(key) { return 'zam-' + (/^ekran-[a-z0-9-]+$/.test(key) ? key : 'q' + hash(key)); }

  /* В веб-приложение Google - без заголовков (иначе браузер шлёт предварительный запрос, который Google не принимает). */
  function post(item) {
    var opt = REMOTE ? {method: 'POST', body: JSON.stringify(item)}
                     : {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(item)};
    return fetch(URL_, opt).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return REMOTE ? r.json().then(function (j) { if (!j.ok) throw new Error(j.error || 'fail'); return j; }) : {ok: true};
    });
  }
  function flush() {
    var q = load(QKEY, []); if (!q.length) return;
    var rest = [], chain = Promise.resolve();
    q.forEach(function (it) { chain = chain.then(function () { return post(it).catch(function () { rest.push(it); }); }); });
    chain.then(function () { save(QKEY, rest); if (REMOTE) fetchNotes(); });
  }
  /* Все замечания из таблицы Google - чтобы под каждым экраном было видно, что уже написали. */
  function fetchNotes() {
    if (!REMOTE) return;
    fetch(URL_ + '?list=1', {cache: 'no-store'}).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) return;
      NOTES = {};
      (j.notes || []).forEach(function (n) { (NOTES[n.block] = NOTES[n.block] || []).push(n); });
      Object.keys(DRAW).forEach(function (k) { DRAW[k](); });
    }).catch(function () {});
  }
  function readB64(f) {
    return new Promise(function (ok, bad) {
      var fr = new FileReader();
      fr.onload = function () { var s = String(fr.result); ok(s.slice(s.indexOf(',') + 1)); };
      fr.onerror = function () { bad(fr.error); };
      fr.readAsDataURL(f);
    });
  }

  function form(key, where, title, small) {
    var wrap = document.createElement('div');
    wrap.className = 'fb' + (small ? ' fb-q' : '');
    wrap.id = anchor(key);
    var id = 'fb-' + key.replace(/[^a-z0-9]/gi, '-');
    wrap.innerHTML = '<div class="fb-box">'
      + '<div class="fb-top">' + (small ? '' : '<span class="fb-lab">Обратная связь</span>')
      + '<span class="fb-ttl">' + esc(small ? 'Есть замечание к этому ответу?' : 'Замечания к экрану «' + title + '»') + '</span>'
      + '<button type="button" class="fb-open" aria-expanded="false" aria-controls="' + id + '">Написать замечание</button></div>'
      + '<div class="fb-seen" hidden><div class="fb-seen-h"></div><ul class="fb-list"></ul></div>'
      + '<div class="fb-form" id="' + id + '" hidden>'
      + '<div class="fb-who" role="group" aria-label="Кто пишет"><span>Кто пишет:</span>'
      + PEOPLE.map(function (p) { return '<button type="button" aria-pressed="false">' + p + '</button>'; }).join('') + '</div>'
      + '<label class="fb-sr" style="position:absolute;left:-9999px" for="' + id + '-t">Замечание</label>'
      + '<textarea class="fb-ta" id="' + id + '-t" placeholder="Что поправить, добавить или убрать? Можно коротко."></textarea>'
      + '<div class="fb-row"><label class="fb-file">Прикрепить файлы<input type="file" multiple></label></div>'
      + '<div class="fb-hint">Фото и документы до 20 МБ придут к нам в исходном виде, без сжатия. Видео и большие файлы - ссылкой на облако прямо в тексте.</div>'
      + '<ul class="fb-files"></ul>'
      + '<div class="fb-row"><button type="button" class="fb-send">Отправить</button><span class="fb-msg" aria-live="polite"></span></div>'
      + '</div></div>';

    var openB = wrap.querySelector('.fb-open'), box = wrap.querySelector('.fb-form'),
        ta = wrap.querySelector('.fb-ta'), send = wrap.querySelector('.fb-send'),
        msg = wrap.querySelector('.fb-msg'), seen = wrap.querySelector('.fb-seen'),
        seenH = wrap.querySelector('.fb-seen-h'), list = wrap.querySelector('.fb-list'),
        who = [].slice.call(wrap.querySelectorAll('.fb-who button')),
        inp = wrap.querySelector('.fb-file input'), flist = wrap.querySelector('.fb-files'), files = [];
    function size(n) { return n > 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' МБ' : Math.max(1, Math.round(n / 1024)) + ' КБ'; }
    function drawFiles() {
      flist.innerHTML = files.map(function (f, i) { return '<li>' + esc(f.name) + ' <span>' + size(f.size) + '</span><button type="button" data-i="' + i + '" aria-label="Убрать файл ' + esc(f.name) + '">убрать</button></li>'; }).join('');
    }
    inp.addEventListener('change', function () { [].slice.call(inp.files).forEach(function (f) { files.push(f); }); inp.value = ''; drawFiles(); });
    flist.addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (b) { files.splice(+b.getAttribute('data-i'), 1); drawFiles(); } });

    function setWho(name) { who.forEach(function (b) { b.setAttribute('aria-pressed', b.textContent === name ? 'true' : 'false'); }); }
    function current() { var b = who.filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; })[0]; return b ? b.textContent : ''; }
    /* Под экраном всегда видны уже написанные замечания: из таблицы Google (в интернете) или из этого браузера (на этом компьютере),
       плюс ещё не отправленные из этого браузера. */
    function draw() {
      var rows = REMOTE
        ? (NOTES[key] || []).map(function (n) { return {a: n.author, t: n.text + (n.files ? '\nФайлы: ' + n.files : ''), d: stamp(n.time)}; })
        : (load(SKEY, {})[key] || []);
      var wait = load(QKEY, []).filter(function (q) { return q.block === key; })
        .map(function (q) { return {a: q.author, t: q.text, d: stamp(q.time), w: 1}; });
      var all = rows.concat(wait);
      seen.hidden = !all.length;
      seenH.textContent = all.length === 1 ? 'Уже написали 1 замечание:' : 'Уже написали замечаний: ' + all.length;
      list.innerHTML = all.map(function (s) {
        return '<li' + (s.w ? ' class="wait"' : '') + '><b>' + esc(s.a || 'Без имени') + ', ' + esc(s.d) + ':</b> ' + esc(s.t)
          + (s.w ? ' <i>(ещё не отправлено, уйдёт при связи)</i>' : '') + '</li>';
      }).join('');
    }
    DRAW[key] = draw;
    draw();
    setWho(load(AKEY, ''));
    who.forEach(function (b) { b.addEventListener('click', function () { setWho(b.textContent); save(AKEY, b.textContent); }); });
    openB.addEventListener('click', function () {
      var on = box.hidden; box.hidden = !on; openB.setAttribute('aria-expanded', on ? 'true' : 'false');
      openB.textContent = on ? 'Свернуть' : 'Написать замечание';
      if (on) ta.focus();
    });
    function fail(t) { send.disabled = false; msg.className = 'fb-msg err'; msg.textContent = t; }
    send.addEventListener('click', function () {
      var text = ta.value.trim();
      if (!text && !files.length) { fail('Напишите замечание или прикрепите файл.'); ta.focus(); return; }
      var names = files.map(function (f) { return f.name; });
      var link = location.origin + location.pathname + '#' + wrap.id;
      var item = {kind: 'note', block: key, where: where, author: current(), text: text, fileNames: names, link: link, page: location.pathname, time: new Date().toISOString()};
      send.disabled = true; msg.className = 'fb-msg'; msg.textContent = 'Отправляю…';
      function done(ok) {
        if (!REMOTE) { var all = load(SKEY, {}); (all[key] = all[key] || []).push({a: item.author, t: text + (names.length ? '\nФайлы: ' + names.join(', ') : ''), d: stamp()}); save(SKEY, all); }
        ta.value = ''; files = []; drawFiles(); send.disabled = false;
        msg.className = 'fb-msg ok';
        msg.textContent = ok ? 'Спасибо, замечание получено.' : 'Сохранено. Отправится, как только появится связь.';
        if (REMOTE) {
          (NOTES[key] = NOTES[key] || []);
          if (ok) NOTES[key].push({author: item.author, text: text, files: names.join(', '), time: item.time});
        }
        draw();
      }
      if (files.length && REMOTE) {
        var big = files.filter(function (f) { return f.size > MAX_FILE; })[0];
        if (big) { fail('Файл «' + big.name + '» больше 20 МБ. Загрузите его в облако (Яндекс Диск, Google Диск) и вставьте ссылку в текст замечания.'); return; }
        var todo = files.slice(), bad = [];
        post(item).then(function (j) {
          var chain = Promise.resolve();
          todo.forEach(function (f, i) {
            chain = chain.then(function () {
              msg.textContent = 'Отправляю файл ' + (i + 1) + ' из ' + todo.length + '…';
              return readB64(f).then(function (data) {
                return post({kind: 'file', reply_to: j.message_id, name: f.name, type: f.type, data: data});
              }).catch(function () { bad.push(f.name); });
            });
          });
          return chain;
        }).then(function () {
          done(true);
          if (bad.length) { msg.className = 'fb-msg err'; msg.textContent = 'Замечание получено, но не дошли файлы: ' + bad.join(', ') + '. Пришлите их ссылкой в новом замечании.'; }
        }).catch(function () { fail('Не отправилось. Проверьте связь и нажмите «Отправить» ещё раз.'); });
        return;
      }
      if (files.length) {
        var fd = new FormData();
        Object.keys(item).forEach(function (k) { fd.append(k, k === 'fileNames' ? names.join(', ') : item[k]); });
        files.forEach(function (f) { fd.append('file', f, f.name); });
        msg.textContent = 'Отправляю файлы…';
        fetch(URL_, {method: 'POST', body: fd}).then(function (r) { if (!r.ok) throw new Error(r.status); done(true); })
          .catch(function () { fail('Файлы не отправились. Проверьте связь и нажмите «Отправить» ещё раз.'); });
        return;
      }
      post(item).then(function () { done(true); }).catch(function () {
        var q = load(QKEY, []); q.push(item); save(QKEY, q); done(false);
      });
    });
    return wrap;
  }

  function title(sec) { var h = sec.querySelector('h1,h2'); return h ? h.textContent.replace(/\s+/g, ' ').trim() : sec.id; }

  /* Ссылка из Telegram ведёт на #zam-…: открыть это место, раскрыть вопрос и подсветить поле замечаний. */
  function goHash() {
    var h = decodeURIComponent(location.hash.slice(1)); if (h.indexOf('zam-') !== 0) return;
    var el = document.getElementById(h); if (!el) return;
    var d = el.closest('details'); if (d) d.open = true;
    el.classList.add('fb-hit');
    setTimeout(function () { el.scrollIntoView({block: 'center'}); }, 300);
    setTimeout(function () { el.classList.remove('fb-hit'); }, 6000);
  }

  function init() {
    var screens = ['hero','znakomo','pochemu','liposomy','vygody','vybor','sravnim','mify','sostav','primenenie','komanda','dokumenty','otzyvy','voprosy','plan','plan-full'];
    screens.forEach(function (id, n) {
      var sec = document.getElementById(id); if (!sec) return;
      var t = id === 'hero' ? 'Первый экран' : id === 'plan-full' ? 'Страница плана работ' : title(sec);
      var w = form('ekran-' + id, 'Экран ' + (n + 1) + ': ' + t, t, false);
      if (window.LB_SMYSLY && window.LB_SMYSLY.screenCard) { var c = window.LB_SMYSLY.screenCard(id); if (c) w.insertAdjacentHTML('afterbegin', c); }
      sec.parentNode.insertBefore(w, sec.nextSibling);
    });
    [].slice.call(document.querySelectorAll('#voprosy details.fq-it')).forEach(function (d) {
      var a = d.querySelector('.fq-a'), s = d.querySelector('summary'); if (!a || !s) return;
      var q = s.textContent.replace(/\s+/g, ' ').trim();
      a.appendChild(form('vopros-' + q.slice(0, 60), 'Частые вопросы: ' + q, q, true));
    });
    fetchNotes();
    flush();
    goHash();
    window.addEventListener('hashchange', goHash);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
