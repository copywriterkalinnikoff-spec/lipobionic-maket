/* План работ по сайту LIPOBIONIC для владельцев (27.11.2026).
   Один источник данных для двух мест:
   - блок «Что сделано и что впереди» в конце макета (index.html, перед формами обратной связи);
   - подробная страница plan.html, из которой позже вырастет доска задач.
   Только для макета на согласование, на живой сайт не ставится. */
(function () {
  var UPDATED = '27 ноября 2026';

  var STAGES = [
    {t: 'Изучение покупателей и конкурентов', s: 'done'},
    {t: 'Смыслы и тексты', s: 'done'},
    {t: 'Макет сайта', s: 'work', n: '14 из 16 экранов'},
    {t: 'Перенос в Тильду', s: 'next'},
    {t: 'Интернет-магазин', s: 'next'},
    {t: 'Запуск', s: 'next'}
  ];

  var DONE = [
    {h: 'Изучил покупателей и конкурентов', items: [
      {t: '3 300 вопросов покупателей', d: 'Прочитал вопросы покупателей под средствами 11 конкурентов на Wildberries. Ответы на сайте написаны их словами и закрывают их страхи.'},
      {t: 'Тайный покупатель у конкурентов', d: 'Прошёл путь покупателя у брендов-конкурентов: сайт, ответы консультантов, что предлагают на «дорого». Сильные приёмы взял, слабые места обошёл.'},
      {t: 'Как другие показывают липосомы', d: 'Разобрал около 40 примеров: сайты брендов, 3D-сайты, ролики. Сцены, как у нас, где видно путь липосомы к месту высыпания, не нашёл ни у кого.'}
    ]},
    {h: 'Смыслы и тексты', items: [
      {t: 'Схема сайта из 16 экранов', d: 'Сайт выстроен как разговор с покупателем: каждый экран отвечает на его сомнение, от «а не будет жечь?» до «а доставка?».'},
      {t: 'Тексты всех 16 экранов', d: 'Словами покупателей, без медицинских обещаний. Факты взяты из ваших интервью, составов и вкладыша крема 127.'},
      {t: 'База ответов для консультантов', d: '23 карточки: как спрашивают, что отвечать, чем подтвердить. Готовая основа для менеджеров и будущего чат-бота.'}
    ]},
    {h: 'Макет сайта', items: [
      {t: '14 экранов свёрстаны', d: 'В дизайне нынешнего сайта, на компьютере и телефоне: первый экран, «Знакомо?», почему средства не помогают, 3D, выгоды, выбор средства, сравнение, мифы, состав, нанесение, команда, документы, отзывы, частые вопросы.'},
      {t: '3D-сцена с липосомами', d: 'По описанию Никиты: пять слоёв кожи, липосома в трёх стадиях, обычный крем уходит вместе с верхним слоем. Можно приблизить, нажать на вещество и прочитать, что оно делает.'},
      {t: 'Подбор средства за 60 секунд', d: 'Покупатель отмечает, что его беспокоит, и сразу видит своё средство.'},
      {t: '23 частых вопроса с ответами', d: 'Кратко и подробно. За каждым ответом настоящие вопросы покупателей, советы дерматологов и научные статьи, 19 листов-доказательств из журналов.'},
      {t: 'Состав простыми словами', d: 'Пять главных веществ, полный состав каждого средства и чего в составе нет.'}
    ]},
    {h: 'Проверки', items: [
      {t: 'Проект в Тильде осмотрен', d: '13 страниц. Тариф позволяет вставлять свой код, значит, 3D и всё задуманное встанет на сайт.'},
      {t: '3D-сцена работает в Тильде', d: 'Проверил на отдельной тестовой странице на компьютере и на ширине телефона. После проверки страницу снял.'},
      {t: 'Формы для ваших замечаний', d: 'Под каждым экраном и каждым ответом можно написать замечание и приложить фото или документ. Файлы приходят в оригинале.'}
    ]}
  ];

  var AHEAD = [
    {h: 'Доделать макет', s: 'work', why: 'Чтобы сайт был готов целиком до переноса.', items: [
      {t: 'Экраны 15 и 16', d: '«Как заказать»: оплата, доставка и сроки без сюрпризов. И финальный экран с подбором средства.'},
      {t: 'Голос для 3D-сцены', d: 'Запишу озвучку шагов, подписей и подсказок. Сейчас сцена идёт без звука.'},
      {t: 'Подарки за контакт', d: 'Подарок, за который человек спокойно заплатил бы сам: личный разбор его полки и схема ухода на 28 дней, проверка умывания, шпаргалка. Шесть вариантов расписаны на странице плана.'},
      {t: 'Сверка цифр и формулировок', d: 'Места с пометкой «? уточнить»: сроки, расход, хранение. Сверю с документами производителя.'},
      {t: 'Ваши замечания', d: 'Всё, что пришлёте через формы, внесу в макет.'}
    ]},
    {h: 'Перенос в Тильду', s: 'next', why: 'Сайт остаётся на вашей Тильде и в узнаваемом дизайне.', items: [
      {t: 'Экраны в блоки Тильды', d: 'В нынешнем дизайне, чтобы бренд остался узнаваемым.'},
      {t: '3D-сцена', d: 'Двумя блоками кода, как уже проверил.'},
      {t: 'Проверка на телефонах и компьютерах', d: 'Каждый экран, каждое окно и подсказка.'}
    ]},
    {h: 'Интернет-магазин', s: 'next', why: 'Чтобы покупатель мог выбрать, оплатить и получить средство без звонков и переписки.', items: [
      {t: 'Карточки пяти средств', d: 'Фото, цена, объём, состав, как наносить, кому подходит. Отдельная страница на каждое средство.'},
      {t: 'Каталог', d: 'Все средства на одной странице с переходом в карточку.'},
      {t: 'Корзина и оформление заказа', d: 'Покупатель кладёт средства в корзину, видит итог и оформляет заказ сам.'},
      {t: 'Оплата картой на сайте', d: 'Подключение платёжного сервиса на ваше юрлицо и чеки покупателю после оплаты.'},
      {t: 'Доставка СДЭК', d: 'Пункт выдачи или курьер. Стоимость доставки видна до оплаты.'},
      {t: 'Сообщения о заказе', d: 'Покупателю - подтверждение заказа и отправки. Вам - уведомление о каждом новом заказе.'},
      {t: 'Чат «Задать вопрос»', d: 'Кнопки на сайте ведут в чат, где отвечает менеджер.'},
      {t: 'Юридические страницы', d: 'Оферта, политика обработки данных и согласие: проверю и обновлю под новый сайт.'},
      {t: 'Контакты', d: 'Настоящий телефон и почта вместо временных.'}
    ]},
    {h: 'Перед запуском', s: 'next', why: 'Чтобы первый же покупатель прошёл весь путь без сбоев.', items: [
      {t: 'Тестовый заказ от начала до конца', d: 'Корзина, оплата, чек, уведомления, доставка.'},
      {t: 'Аналитика', d: 'Яндекс Метрика и Google Analytics: сколько людей пришло, откуда и сколько из них купили.'},
      {t: 'Своя статистика', d: 'Какие вопросы и карточки читают чаще всего. Так видно, что волнует покупателей.'},
      {t: 'Поисковики', d: 'Заголовки и описания страниц, чтобы сайт находили в Яндексе и Google.'},
      {t: 'Скорость', d: 'Сайт быстро открывается и на слабом телефоне.'}
    ]},
    {h: 'После запуска', s: 'next', why: 'Чтобы покупатели возвращались и приводили других.', items: [
      {t: 'Отзывы первых покупателей', d: 'С фото и с их согласия.'},
      {t: 'Чат-бот и консультанты', d: 'На основе готовой базы ответов.'},
      {t: 'Письма после покупки', d: 'Совет по уходу и напоминание, когда флакон заканчивается.'}
    ]}
  ];

  function count(groups) { return groups.reduce(function (n, g) { return n + g.items.length; }, 0); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  var LBL = {done: 'Сделано', work: 'В работе', next: 'Впереди'};

  var css = ''
    + '.pl{font-family:Onest,Arial,sans-serif;color:#1D1D1F;text-align:left}'
    + '.pl *{box-sizing:border-box}'
    + '.pl-sec{background:#f5f7fa;padding:72px 24px 80px}'
    + '.pl-in{max-width:1056px;margin:0 auto}'
    + '.pl-eb{font-size:12px;line-height:1.4;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#386fb5;margin:0 0 12px}'
    + '.pl h2{font-size:32px;line-height:1.2;font-weight:700;margin:0 0 12px}'
    + '.pl-lead{font-size:17px;line-height:1.55;color:#4a5260;max-width:720px;margin:0 0 32px}'
    + '.pl-road{list-style:none;margin:0 0 36px;padding:0;display:grid;grid-template-columns:repeat(6,1fr);gap:0}'
    + '.pl-road li{position:relative;padding:34px 10px 0 0;font-size:14px;line-height:1.35;color:#5b6472}'
    + '.pl-road li:before{content:"";position:absolute;left:0;right:0;top:10px;height:3px;background:#d9e0ea}'
    + '.pl-road li.done:before,.pl-road li.work:before{background:#386fb5}'
    + '.pl-road li.work:before{background:linear-gradient(90deg,#386fb5 50%,#d9e0ea 50%)}'
    + '.pl-road li:last-child:before{right:auto;width:24px}'
    + '.pl-road i{position:absolute;left:0;top:0;width:24px;height:24px;border-radius:50%;background:#fff;border:3px solid #d9e0ea;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:13px;font-weight:700;color:#fff}'
    + '.pl-road li.done i{background:#386fb5;border-color:#386fb5}'
    + '.pl-road li.work i{border-color:#386fb5}'
    + '.pl-road b{display:block;color:#1D1D1F;font-weight:600;font-size:15px}'
    + '.pl-road li.next b{color:#5b6472}'
    + '.pl-road em{display:block;font-style:normal;color:#386fb5;font-weight:600;font-size:13px;margin-top:2px}'
    + '.pl-road li.next em{color:#8a94a3}'
    + '.pl-cols{display:grid;grid-template-columns:1fr 1fr;gap:20px}'
    + '.pl-col{background:#fff;border:1px solid #e3e8ee;border-radius:18px;padding:24px 24px 20px}'
    + '.pl-col h3{font-size:21px;line-height:1.3;margin:0 0 4px;display:flex;align-items:baseline;gap:10px}'
    + '.pl-col h3 span{font-size:14px;font-weight:600;color:#386fb5;background:#eaf1fa;border-radius:999px;padding:2px 10px}'
    + '.pl-col.ahead h3 span{color:#5b6472;background:#eef1f5}'
    + '.pl-g{margin-top:16px}'
    + '.pl-g h4{font-size:15px;font-weight:600;margin:0 0 6px;color:#1D1D1F}'
    + '.pl-g ul{list-style:none;margin:0;padding:0}'
    + '.pl-g li{position:relative;padding:3px 0 3px 26px;font-size:15px;line-height:1.45;color:#3b4350}'
    + '.pl-g li:before{content:"";position:absolute;left:0;top:7px;width:16px;height:16px;border-radius:50%}'
    + '.pl-col.done .pl-g li:before{background:#386fb5 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27%3E%3Cpath d=%27M4.5 8.2l2.2 2.2 4.8-4.8%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%271.8%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E") center/16px no-repeat}'
    + '.pl-col.ahead .pl-g li:before{border:2px solid #b8c3d2;background:#fff}'
    + '.pl-col.ahead .pl-g.work li:before{border-color:#386fb5}'
    + '.pl-tag{display:inline-block;font-size:12px;font-weight:600;letter-spacing:.04em;border-radius:999px;padding:1px 8px;margin-left:6px;vertical-align:1px}'
    + '.pl-tag.work{color:#386fb5;background:#eaf1fa}.pl-tag.next{color:#5b6472;background:#eef1f5}.pl-tag.done{color:#fff;background:#386fb5}'
    + '.pl-more{display:inline-flex;align-items:center;gap:8px;margin-top:28px;font-size:16px;font-weight:600;color:#fff;background:#386fb5;border-radius:999px;padding:13px 24px;text-decoration:none}'
    + '.pl-more:hover{background:#2f5f9c}.pl-more:focus-visible{outline:2px solid #386fb5;outline-offset:3px}'
    + '.pl-upd{font-size:13px;color:#5b6472;margin-top:14px}'
    /* подробная страница */
    + '.pl-page{background:#f5f7fa;min-height:100vh}'
    + '.pl-top{background:#fff;border-bottom:1px solid #e3e8ee}'
    + '.pl-top .pl-in{padding:16px 24px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}'
    + '.pl-top a{color:#386fb5;font-weight:600;text-decoration:none;font-size:15px}'
    + '.pl-top span{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#5b6472}'
    + '.pl h1{font-size:36px;line-height:1.15;font-weight:700;margin:0 0 12px}'
    + '.pl-nums{display:flex;gap:12px;flex-wrap:wrap;margin:0 0 32px}'
    + '.pl-num{background:#fff;border:1px solid #e3e8ee;border-radius:14px;padding:14px 18px;min-width:150px}'
    + '.pl-num b{display:block;font-size:30px;line-height:1.1;color:#386fb5}'
    + '.pl-num.next b{color:#5b6472}'
    + '.pl-num span{font-size:14px;color:#5b6472}'
    + '.pl-h{font-size:26px;line-height:1.25;margin:48px 0 6px}'
    + '.pl-why{font-size:15px;color:#5b6472;margin:0 0 14px}'
    + '.pl-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}'
    + '.pl-steps li{background:#fff;border:1px solid #e3e8ee;border-radius:14px;padding:16px 18px}'
    + '.pl-steps li b{display:block;font-size:16px;line-height:1.35;margin-bottom:4px}'
    + '.pl-steps li p{margin:0;font-size:15px;line-height:1.5;color:#3b4350}'
    + '.pl-steps.done li{border-left:4px solid #386fb5}'
    + '.pl-steps.work li{border-left:4px solid #9fb6d6}'
    + '.pl-steps.pl-leads{grid-template-columns:repeat(auto-fill,minmax(420px,1fr))}.pl-steps a{color:#386fb5;font-weight:600}'
    + '.pl-board{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:14px}'
    + '.pl-board>div{background:#eef1f5;border-radius:16px;padding:14px}'
    + '.pl-board h3{font-size:15px;font-weight:700;margin:0 0 10px;display:flex;justify-content:space-between}'
    + '.pl-board h3 span{color:#5b6472;font-weight:600}'
    + '.pl-board ul{list-style:none;margin:0;padding:0}'
    + '.pl-board li{background:#fff;border-radius:10px;padding:9px 12px;margin-bottom:8px;font-size:14px;line-height:1.4;box-shadow:0 1px 2px rgba(16,24,40,.06)}'
    + '.pl-board li small{display:block;color:#5b6472;font-size:12px;margin-top:2px}'
    + '@media (max-width:900px){.pl-road{grid-template-columns:repeat(3,1fr);row-gap:22px}.pl-board{grid-template-columns:1fr}}'
    + '@media (max-width:700px){.pl-steps.pl-leads{grid-template-columns:1fr}.pl-sec{padding:56px 16px 64px}.pl h2{font-size:26px}.pl h1{font-size:28px}.pl-cols{grid-template-columns:1fr}.pl-col{padding:20px 18px 16px}'
    + '.pl-road{grid-template-columns:1fr;row-gap:0}.pl-road li{padding:2px 0 16px 38px;min-height:42px}.pl-road li:before{left:10px;right:auto;top:24px;bottom:0;width:3px;height:auto}.pl-road li:last-child:before{display:none}'
    + '.pl-num{min-width:0;flex:1 1 0;padding:12px 14px}.pl-num b{font-size:26px}.pl-road li.work:before{background:linear-gradient(180deg,#386fb5 50%,#d9e0ea 50%)}.pl-steps{grid-template-columns:1fr}.pl-top .pl-in{padding:14px 16px}.pl-page .pl-sec{padding-top:32px}}';

  function addCss() { var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); }

  function road() {
    return '<ol class="pl-road" aria-label="Этапы работы">' + STAGES.map(function (s, i) {
      return '<li class="' + s.s + '"><i aria-hidden="true">' + (s.s === 'done' ? '&#10003;' : '') + '</i><b>' + esc(s.t) + '</b>'
        + '<em>' + (s.n ? esc(s.n) : LBL[s.s]) + '</em></li>';
    }).join('') + '</ol>';
  }

  function summary() {
    var d = count(DONE), a = count(AHEAD);
    var cols = '<div class="pl-cols">'
      + '<div class="pl-col done"><h3>Сделано <span>' + d + '</span></h3>'
      + DONE.map(function (g) { return '<div class="pl-g"><h4>' + esc(g.h) + '</h4><ul>' + g.items.map(function (it) { return '<li>' + esc(it.t) + '</li>'; }).join('') + '</ul></div>'; }).join('')
      + '</div>'
      + '<div class="pl-col ahead"><h3>Впереди <span>' + a + '</span></h3>'
      + AHEAD.map(function (g) { return '<div class="pl-g ' + g.s + '"><h4>' + esc(g.h) + (g.s === 'work' ? '<span class="pl-tag work">в работе</span>' : '') + '</h4><ul>' + g.items.map(function (it) { return '<li>' + esc(it.t) + '</li>'; }).join('') + '</ul></div>'; }).join('')
      + '</div></div>';
    var sec = document.createElement('section');
    sec.id = 'plan'; sec.className = 'pl pl-sec';
    sec.innerHTML = '<div class="pl-in"><p class="pl-eb">Для владельцев</p><h2>Работа над сайтом: что сделано и что впереди</h2>'
      + '<p class="pl-lead">Здесь видно, на каком этапе сайт и что осталось, чтобы интернет-магазин заработал: от последних экранов до корзины, оплаты и доставки.</p>'
      + road() + cols
      + '<a class="pl-more" href="plan.html">Подробный план по шагам <span aria-hidden="true">&rarr;</span></a>'
      + '<p class="pl-upd">Обновлено ' + UPDATED + '</p></div>';
    return sec;
  }

  function full(root) {
    var d = count(DONE), a = count(AHEAD), w = AHEAD.filter(function (g) { return g.s === 'work'; }).reduce(function (n, g) { return n + g.items.length; }, 0);
    var html = '<div class="pl-top"><div class="pl-in"><a href="index.html#plan">&larr; К макету сайта</a><span>LIPOBIONIC · план работ</span></div></div>'
      + '<section class="pl-sec"><div class="pl-in">'
      + '<p class="pl-eb">Обновлено ' + UPDATED + '</p><h1>Сайт LIPOBIONIC: что сделано и что впереди</h1>'
      + '<p class="pl-lead">Весь путь от исследования до работающего интернет-магазина. Каждый пункт: что это и что даёт вам. Блог в этот план не входит, он идёт отдельно.</p>'
      + '<div class="pl-nums"><div class="pl-num"><b>' + d + '</b><span>сделано</span></div><div class="pl-num"><b>' + w + '</b><span>в работе</span></div><div class="pl-num next"><b>' + (a - w) + '</b><span>впереди</span></div></div>'
      + road()
      + smysl()
      + '<h2 class="pl-h">Что сделано</h2>'
      + DONE.map(function (g) { return '<h3 class="pl-h" style="font-size:20px;margin-top:28px">' + esc(g.h) + '</h3><ol class="pl-steps done">' + g.items.map(function (it) { return '<li><b>' + esc(it.t) + '</b><p>' + esc(it.d) + '</p></li>'; }).join('') + '</ol>'; }).join('')
      + '<h2 class="pl-h">Что впереди</h2>'
      + AHEAD.map(function (g) { return '<h3 class="pl-h" style="font-size:20px;margin-top:28px">' + esc(g.h) + '<span class="pl-tag ' + g.s + '">' + LBL[g.s].toLowerCase() + '</span></h3><p class="pl-why">' + esc(g.why) + '</p><ol class="pl-steps ' + g.s + '">' + g.items.map(function (it) { return '<li><b>' + esc(it.t) + '</b><p>' + esc(it.d) + '</p></li>'; }).join('') + '</ol>'; }).join('')
      + leads()
      + '<h2 class="pl-h">Доска задач</h2><p class="pl-why">Все пункты одним взглядом. Карточки переходят слева направо по мере работы.</p>'
      + '<div class="pl-board">'
      + col('Впереди', AHEAD.filter(function (g) { return g.s === 'next'; }))
      + col('В работе', AHEAD.filter(function (g) { return g.s === 'work'; }))
      + col('Сделано', DONE)
      + '</div></div></section>';
    root.innerHTML = html;
    function smysl() {
      var S = window.LB_SMYSLY; if (!S) return '';
      return '<h2 class="pl-h">Задачи сайта</h2><ol class="sm-goals" style="margin-top:14px">' + S.goals.map(function (g) { return '<li><b>' + esc(g.t) + '</b><span>' + esc(g.d) + '</span></li>'; }).join('') + '</ol>'
        + '<h2 class="pl-h">Путь покупателя: 16 экранов</h2><p class="pl-why">Каждый экран отвечает на одно сомнение и ведёт к следующему шагу.</p>' + S.path(0)
        + S.journey.map(function (p) {
            var list = S.screens.filter(function (s) { return s.j === p.k; });
            var h = '<h3 class="pl-h" style="font-size:20px;margin-top:28px">' + p.k + '. ' + esc(p.t) + '</h3>';
            if (!list.length) return h + '<p class="pl-why">Письма после покупки, чат, напоминание, когда флакон заканчивается, и просьба об отзыве. Чтобы человек вернулся за новым флаконом.</p>';
            return h + '<ol class="pl-steps">' + list.map(function (s) {
              return '<li><b>Экран ' + s.n + '. ' + esc(s.t) + '</b>' + row('Зачем', s.zachem) + row('Сомнение', s.somnenie) + row('Ведёт', s.vedet) + '</li>';
            }).join('') + '</ol>';
          }).join('');
    }
    function row(k, v) { return '<p style="margin-top:8px"><b style="display:inline;font-size:14px">' + k + ':</b> ' + esc(v) + '</p>'; }
    function leads() {
      var S = window.LB_SMYSLY; if (!S) return '';
      function rv(x) { return '<li><b>' + esc(x.t) + '</b><p>' + esc(x.d) + (x.u ? ' <a href="' + x.u + '" target="_blank" rel="noopener">Посмотреть</a>' : '') + '</p></li>'; }
      return '<h2 class="pl-h">Подарки за контакт</h2>'
        + '<p class="pl-why">Цель: подарок, за который человек спокойно заплатил бы несколько тысяч рублей. Он закрывает конкретное сомнение, даёт нам контакт и ведёт к первой покупке. Путь такой: подарок, контакт, переписка и сопровождение в Telegram или MAX, первая покупка, напоминание о новом флаконе.</p>'
        + '<h3 class="pl-h" style="font-size:20px;margin-top:28px">Что дают бесплатно в США и Европе</h3><ol class="pl-steps">' + S.rivals.world.map(rv).join('') + '</ol>'
        + '<h3 class="pl-h" style="font-size:20px;margin-top:28px">Что дают в России</h3><ol class="pl-steps">' + S.rivals.ru.map(rv).join('') + '</ol>'
        + '<p class="pl-why" style="margin-top:14px;color:#1D1D1F"><b>Вывод.</b> ' + esc(S.rivals.vyvod) + '</p>'
        + '<h3 class="pl-h" style="font-size:20px;margin-top:28px">Наши подарки: шесть вариантов</h3><ol class="pl-steps pl-leads">' + S.leads.map(function (l) {
            return '<li><b>' + esc(l.t) + ' <span class="pl-tag work">' + esc(l.tag) + '</span></b>' + row('Что получает человек', l.forma) + row('Для кого', l.komu) + row('Какой вопрос закрывает', l.vopros) + row('В чём ценность', l.cennost) + row('Как помогает продаже', l.prodazha) + row('Где на сайте', l.gde) + row('Что нужно для запуска', l.nuzhno) + '</li>';
          }).join('') + '</ol>';
    }

    function col(name, groups) {
      var items = []; groups.forEach(function (g) { g.items.forEach(function (it) { items.push('<li>' + esc(it.t) + '<small>' + esc(g.h) + '</small></li>'); }); });
      return '<div><h3>' + name + '<span>' + items.length + '</span></h3><ul>' + items.join('') + '</ul></div>';
    }
  }

  function init() {
    addCss();
    var root = document.getElementById('plan-full');
    if (root) { full(root); return; }
    var after = document.getElementById('voprosy');
    if (after) after.parentNode.insertBefore(summary(), after.nextSibling);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
