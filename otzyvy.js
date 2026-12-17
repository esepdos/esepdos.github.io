// Отзывы клиентов (17.12.2026): берёт опубликованные отзывы с сервера и показывает их.
// На главной блок #otzyvy с 3 свежими, на otzyvy.html все. Пока отзывов нет, блок на главной скрыт.
(function () {
  var MES = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function month(d) { var t = new Date(d); return isNaN(t) ? '' : MES[t.getMonth()] + ' ' + t.getFullYear(); }
  function card(x) {
    var nm = String(x.name || '').trim(), h = 0;
    for (var i = 0; i < nm.length; i++) h = (h * 31 + nm.charCodeAt(i)) % 997;
    return '<figure class="rv"><figcaption><span class="rv-av rv-c' + (h % 5) + '">' + esc(nm.charAt(0).toUpperCase()) + '</span>' +
      '<span class="rv-who"><b>' + esc(nm) + '</b>' + (x.about ? '<span>' + esc(x.about) + '</span>' : '') + '</span></figcaption>' +
      '<blockquote>' + esc(x.text).replace(/\n+/g, '<br>') + '</blockquote>' +
      (x.month ? '<i class="rv-dt">' + month(x.month) + '</i>' : '') + '</figure>';
  }
  function render(items) {
    document.querySelectorAll('[data-otzyvy]').forEach(function (box) {
      var lim = Number(box.getAttribute('data-otzyvy')) || 1000, list = (items || []).slice(0, lim);
      var holder = box.closest('[data-otzyvy-wrap]');
      if (!list.length) { if (holder && holder.hasAttribute('data-hide-empty')) holder.hidden = true; else box.innerHTML = '<p class="rv-empty">Здесь будут отзывы наших клиентов. Первые уже пишутся.</p>'; return; }
      box.innerHTML = list.map(card).join('');
      if (holder) holder.hidden = false;
    });
  }
  window.EsepOtzyvy = { render: render };
  fetch('/api/review/list', { cache: 'no-cache' }).then(function (r) { return r.json(); })
    .then(function (j) { render(j.items || []); }).catch(function () { render([]); });
})();
