// Калькулятор стоимости EsepDos: окно по кнопке «Рассчитать стоимость» (ссылки href="#calc").
// Все вопросы на одном экране (конструктор), сумма внизу окна меняется сразу. Цены: сетка от 02.12.2026 (база по обороту).
// Один файл на все страницы: цены и вопросы править только здесь.
(function () {
  const M = document.getElementById('calcModal'), B = document.getElementById('cmBody'), BAR = document.getElementById('cmBar'), ST = document.getElementById('cmStep'), BACK = document.getElementById('cmBack');
  if (!M || !B) return;
  const WA = 'https://wa.me/77052747373';
  const css = document.createElement('style');
  css.textContent = '.cm-opts button span{display:block;font-size:13px;color:var(--hint,#5b6470);margin-top:2px}' +
    '.cm-opts button.on{border-color:var(--teal);background:#e8f6f4}.cm-opts button.on span{color:var(--teal)}' +
    '.cm-box{max-width:560px}.cm-opts.g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.cm-opts.g button{padding:8px 10px;font-size:14.5px}.cm-opts.g button:last-child:nth-child(odd){grid-column:span 2}' +
    '.cm-blk{border-top:1px solid var(--line);padding-top:12px;margin-top:12px}.cm-blk:first-child{border-top:0;margin-top:0;padding-top:0}.cm-blk .cm-q{font-size:16px;margin:0 0 8px}' +
    '.cm-sum-t{flex:1;min-width:0;white-space:nowrap}.cm-sum-t b{font-size:19px}.cm-sum-t span{font-size:13px;color:var(--hint,#5b6470)}.cm-sum-t small{white-space:normal}.cm-sum{display:flex;align-items:center;gap:10px}.cm-sum .btn{margin:0;width:auto;white-space:nowrap;padding:10px 14px}' +
    '.cm-hint{font-size:13.5px;color:var(--hint,#5b6470);margin:-6px 0 12px}' +
    '.cm-sum{position:sticky;bottom:-16px;background:#fff;border-top:1px solid var(--line);margin:14px -18px -16px;padding:10px 18px 14px}' +
    '.cm-sum b{font-size:20px}.cm-sum small{display:block;font-size:13px;color:var(--hint,#5b6470)}' +
    '.cm-next{margin-top:12px;width:100%}.cm-note{font-size:13px;color:var(--hint,#5b6470);margin:8px 0 0}' +
    '.cm-inc{list-style:none;margin:6px 0 10px;padding:0}.cm-inc li{padding:5px 0 5px 24px;position:relative;font-size:14.5px;border-bottom:1px solid var(--line)}' +
    '.cm-inc li:before{content:"✓";position:absolute;left:0;top:5px;width:17px;height:17px;border-radius:5px;background:var(--teal);color:#fff;font-size:11px;text-align:center;line-height:17px}' +
    '.cm-brk{font-size:13.5px;margin:4px 0 8px}.cm-brk div{display:flex;justify-content:space-between;gap:10px;padding:3px 0;border-bottom:1px dashed var(--line)}.cm-brk div.t{font-weight:700;border-bottom:0}' +
    '.cm-brk span:last-child{white-space:nowrap}';
  document.head.appendChild(css);

  const Q = [
    {k:'who', t:'Для кого учёт?', o:[['biz','Бизнес','салон, магазин, центр, ТОО'],['self','Личные финансы','20 000 тг в месяц']]},
    {k:'turn', t:'Оборот в месяц', h:'Примерно, сколько денег приходит от клиентов. От оборота зависит, сколько операций сверяет финансист.', o:[['1','до 1 млн','«Старт» 40 000 тг в месяц'],['5','1-5 млн','70 000 тг в месяц'],['20','5-20 млн','100 000 тг в месяц'],['50','20-50 млн','150 000 тг в месяц'],['99','больше 50 млн','от 300 000 тг в месяц']]},
    {k:'staff', g:1, t:'Сколько сотрудников, считая вас?', h:'На цену не влияет, нужно, чтобы подобрать тариф.', o:[['5','до 5',''],['10','6-10',''],['20','11-20',''],['99','больше 20','']]},
    {k:'points', g:1, t:'Сколько точек или филиалов?', h:'Первая входит в цену. Больше 5: напишите, посчитаем.', o:[['1','1','входит в цену'],['2','2','+20 000 тг в месяц'],['3','3','+40 000 тг в месяц'],['4','4','+60 000 тг в месяц'],['5','5','+80 000 тг в месяц']]},
    {k:'soft', multi:1, t:'В каких программах ведёте учёт?', h:'Можно выбрать несколько. Одна программа входит в цену, каждая следующая +20 000 тг в месяц, 1С всегда +20 000 тг в месяц.', o:[['none','Нигде, в тетради',''],['excel','Excel, Google Таблицы',''],['crm','Altegio и похожие',''],['kaspi','Kaspi, касса',''],['1c','1С','+20 000 тг в месяц']]},
    {k:'state', t:'Знаете, сколько бизнес заработал в прошлом месяце?', h:'Влияет только на внедрение, один раз.', o:[['0','Да, цифры сходятся с банком','без доплаты'],['30000','Примерно, но не всё сходится','+30 000 тг разово'],['60000','Нет, учёт почти не ведётся','+60 000 тг разово']]},
    {k:'rest', t:'Нужен учёт за более долгий срок?', h:'Во внедрение входят последние 2 месяца: по ним настраиваем статьи и план. Более ранний срок нужен, например, чтобы видеть весь год.', o:[['2','Хватит 2 месяцев','входит во внедрение'],['6','6 месяцев','+80 000 тг разово'],['12','12 месяцев','+200 000 тг разово']]}
  ];
  const DEF = {who:'biz', turn:'5', staff:'5', points:'1', soft:['none'], state:'0', rest:'2'};
  const BASE = {'1':70000,'5':70000,'20':100000,'50':150000};
  const TL = {'1':'до 1 млн','5':'1-5 млн','20':'5-20 млн','50':'20-50 млн'};
  const INC = {
    biz:['Сверка банков, Kaspi и ваших программ каждую неделю','Отчёт о прибыли и деньгах раз в месяц','Прогноз денег: хватит ли на зарплату, налоги и поставщиков','Связь с финансистом: приложение, WhatsApp, телефон','Созвон раз в месяц, до 1 часа'],
    start:['Сверка банков, Kaspi и ваших программ раз в месяц','Отчёт о прибыли и деньгах раз в месяц','Связь с финансистом: приложение, WhatsApp, телефон','Без созвонов'],
    mid:['Всё, что входит для малого бизнеса','Два созвона в месяц, до 1 часа','Состав работ и точную цену назовём после диагностики'],
    self:['Учёт доходов и расходов семьи в приложении','Отчёт раз в месяц: куда уходят деньги','План по кредитам и накоплениям','Связь с финансистом: приложение, WhatsApp, телефон']
  };
  let S, step, done;
  const n = v => v.toLocaleString('ru-RU').replace(/ |,/g, ' ');
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const seq = () => S.who === 'self' ? Q.slice(0, 1) : Q;
  const goal = g => { try { if (window.ym) ym(114790636, 'reachGoal', g); } catch (e) {} };

  function calc() {
    if (S.who === 'self') return {kind:'self', month:20000, impl:40000, rows:[['Личные финансы', 20000], ['Итого в месяц', 20000]], irows:[['Итого внедрение, один раз', 40000]], tier:'Личные финансы'};
    if (S.turn === '99') return {kind:'mid', tier:'Средний бизнес'};
    const start = S.turn === '1' && S.points === '1' && S.staff === '5';
    const rows = []; let month;
    if (start) { month = 40000; rows.push(['Тариф «Старт»: оборот до 1 млн, 1 точка', 40000]); }
    else { month = BASE[S.turn]; rows.push(['Оборот ' + TL[S.turn], month]); }
    const add = (c, l, v) => { if (c) { month += v; rows.push([l, v]); } };
    const progs = S.soft.filter(x => x !== 'none');
    add(+S.points > 1, 'Точек сверх первой: ' + (S.points - 1), (S.points - 1) * 20000);
    add(progs.includes('1c'), '1С', 20000);
    add(progs.length > 1, 'Программ сверх первой: ' + (progs.length - 1), (progs.length - 1) * 20000);
    rows.push(['Итого в месяц', month]);
    let impl = start ? 50000 : month;
    const ir = [[start ? 'Внедрение: тариф «Старт»' : 'Внедрение: цена одного месяца', impl]];
    if (+S.state) { impl += +S.state; ir.push([S.state === '30000' ? 'Цифры сходятся не полностью' : 'Учёт почти не ведётся', +S.state]); }
    if (+S.rest > 2) { const x = (S.rest - 2) * 20000; impl += x; ir.push(['Учёт за ' + S.rest + ' мес. (2 входят)', x]); }
    ir.push(['Итого внедрение, один раз', impl]);
    return {kind: start ? 'start' : 'biz', tier: start ? 'Тариф «Старт»' : 'Бизнес, оборот ' + TL[S.turn], month, impl, rows, irows: ir,
      note: S.turn === '1' && !start ? '«Старт» только при обороте до 1 млн, одной точке и до 5 сотрудников, поэтому цена как при обороте 1-5 млн.' : ''};
  }
  const label = q => { const v = S[q.k]; const f = x => (q.o.find(o => o[0] === x) || [, x])[1]; return Array.isArray(v) ? v.map(f).join(', ') : f(v); };
  const sumHtml = r => '<div class="cm-sum">' + (r.kind === 'mid' ? '<b>от 300 000 тг</b> в месяц<small>Точную цену назовём после диагностики за неделю (50 000 тг)</small>' : '<b>' + n(r.month) + ' тг</b> <span>в месяц</span><small>Внедрение ' + n(r.impl) + ' тг один раз</small>') + '</div>';
  const rowsHtml = rows => rows.map(x => { const t = x[0].indexOf('Итого') === 0; return '<div' + (t ? ' class="t"' : '') + '><span>' + esc(x[0]) + '</span><span>' + (t ? '' : '+') + n(x[1]) + ' тг</span></div>'; }).join('');

  function show() {
    const s = seq(), r = calc(), box = M.querySelector('.cm-box'), top = box ? box.scrollTop : 0;
    BACK.hidden = true;
    ST.textContent = 'Выберите ответы, сумма внизу меняется сразу';
    BAR.parentNode.style.display = 'none';
    const answers = {}; s.forEach(q => answers[q.t] = label(q));
    const lines = s.map(q => q.t + ' ' + label(q)).join('; ');
    const msg = 'Здравствуйте! Посчитал(а) стоимость на сайте: ' + (r.kind === 'mid' ? 'средний бизнес, от 300 000 тг в месяц' : n(r.month) + ' тг в месяц, внедрение ' + n(r.impl) + ' тг') + '. ' + lines + '.';
    const qs = s.map(q => {
      const on = v => q.multi ? S[q.k].includes(v) : S[q.k] === v;
      return '<div class="cm-blk"><p class="cm-q">' + q.t + '</p>' + (q.h ? '<p class="cm-hint">' + q.h + '</p>' : '') +
        '<div class="cm-opts g">' + q.o.map(o => '<button data-k="' + q.k + '" data-v="' + o[0] + '"' + (on(o[0]) ? ' class="on"' : '') + '>' + o[1] + (o[2] ? '<span>' + o[2] + '</span>' : '') + '</button>').join('') + '</div>' +
        (q.k === 'turn' && r.note ? '<p class="cm-note">' + r.note + '</p>' : '') + '</div>';
    }).join('');
    const inc = INC[r.kind];
    B.innerHTML = qs + '<div class="cm-res cm-blk"><p class="cm-q">' + (r.kind === 'start' ? 'Тариф «Старт»: входит в цену' : r.kind === 'mid' ? 'Средний бизнес' : 'Входит в цену') + '</p>' +
      '<ul class="cm-inc">' + inc.map(x => '<li>' + x + '</li>').join('') + '</ul>' +
      (r.kind === 'mid' ? '' : '<p class="cm-hint" style="margin:10px 0 2px">Из чего складывается</p><div class="cm-brk">' + rowsHtml(r.rows) + '<div style="border:0;height:6px"></div>' + rowsHtml(r.irows) + '</div>') +
      '<div class="gift">🎁 До 31 декабря первый месяц сопровождения в подарок</div>' +
      (S.who === 'biz' ? '<p class="muted" style="margin:0 0 6px;font-size:13px">Можно начать с диагностики за неделю (50 000 тг): она засчитывается во внедрение, если продолжаем.</p>' : '') +
      '<p class="muted" style="margin:0;font-size:13px">Цену называем до начала работы, без вашего согласия она не меняется.</p>' +
      '<a class="btn btn-wa" style="margin-top:12px" target="_blank" rel="noopener" href="' + WA + '?text=' + encodeURIComponent(msg) + '">Написать в WhatsApp</a></div>' +
      '<div class="cm-sum"><div class="cm-sum-t">' + (r.kind === 'mid' ? '<b>от 300 000 тг</b> в месяц<small>Точную цену назовём после диагностики</small>' : '<b>' + n(r.month) + ' тг</b> <span>в месяц</span><small>Внедрение ' + n(r.impl) + ' тг один раз</small>') + '</div>' +
      '<button class="btn btn-gold" id="cmLead">Оставить заявку</button></div>';
    if (box) box.scrollTop = top;
    B.querySelectorAll('.cm-opts button').forEach(b => b.onclick = () => {
      const k = b.dataset.k, v = b.dataset.v, q = Q.find(x => x.k === k);
      if (q.multi) {
        let a = S[k].filter(x => x !== v);
        if (!S[k].includes(v)) a = v === 'none' ? ['none'] : a.filter(x => x !== 'none').concat(v);
        S[k] = a.length ? a : ['none'];
      } else S[k] = v;
      if (!done) { done = true; goal('calc_done'); }
      show();
    });
    document.getElementById('cmLead').onclick = () => {
      const cf = Object.assign({'Вариант': r.tier, 'Расчёт': r.kind === 'mid' ? 'от 300 000 тг в месяц' : n(r.month) + ' тг в месяц, внедрение ' + n(r.impl) + ' тг'}, answers);
      const short = r.kind === 'mid' ? 'средний бизнес, от 300 000 тг' : n(r.month) + ' тг в месяц';
      const z = document.getElementById('zayavka');
      if (z) {
        window.__calc = cf; close();
        if (window.__ldShow) window.__ldShow(); else { z.hidden = false; z.scrollIntoView({behavior:'smooth'}); }
        const c = document.getElementById('ldCalc'); if (c) { c.hidden = false; c.textContent = 'К заявке приложим ваш расчёт: ' + short; }
      } else {
        try { sessionStorage.setItem('esepCalc', JSON.stringify({cf, short})); } catch (e) {}
        location.href = '/#zayavka';
      }
    };
  }
  function reset() { S = JSON.parse(JSON.stringify(DEF)); step = 0; done = false; }
  BACK.onclick = () => { if (step > 0) { step--; show(); } };
  function open(e) { if (e) e.preventDefault(); reset(); show(); M.hidden = false; document.body.style.overflow = 'hidden'; goal('calc_open'); }
  function close() { M.hidden = true; document.body.style.overflow = ''; }
  document.getElementById('cmClose').onclick = close;
  M.onclick = e => { if (e.target === M) close(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !M.hidden) close(); });
  document.querySelectorAll('a[href="#calc"]').forEach(a => a.onclick = open);
  if (location.hash === '#calc') open();
  // расчёт, принесённый с другой страницы, прикладываем к форме заявки на главной
  try {
    const saved = JSON.parse(sessionStorage.getItem('esepCalc') || 'null');
    const c = document.getElementById('ldCalc');
    if (saved && c) { window.__calc = saved.cf; c.hidden = false; c.textContent = 'К заявке приложим ваш расчёт: ' + saved.short; sessionStorage.removeItem('esepCalc'); }
  } catch (e) {}
})();
