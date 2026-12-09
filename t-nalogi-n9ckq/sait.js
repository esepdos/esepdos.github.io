/* Статьи «Налогов» на компьютере: текст колонкой и справа оглавление, цифры 2027 и калькуляторы. */
(function(){
  var p=location.pathname, base=p.slice(0,p.lastIndexOf('/')+1), f=p.slice(p.lastIndexOf('/')+1);
  if(!f||f==='index.html'||/^(kalendar-2027|prazdniki|dlya-biznesa-2027)\.html$/.test(f))return;
  var m=document.querySelector('main.wrap');if(!m||m.querySelector('.st-col'))return;
  var col=document.createElement('div');col.className='st-col';
  while(m.firstChild)col.appendChild(m.firstChild);m.appendChild(col);
  var hs=[].slice.call(col.querySelectorAll('h2')).filter(function(h){var s=h.textContent.trim();return !h.closest('.prod,.sig,.disc')&&s&&!/^(Источник|История изменений|Ещё по теме)/.test(s)});
  var a=document.createElement('aside');a.className='st-side';a.setAttribute('aria-label','Содержание и цифры 2027');
  var h='';
  if(hs.length>2){h+='<div class="sb"><div class="st-t">На этой странице</div><ol class="st-toc">';
    hs.forEach(function(x,i){var sec=x.closest('[id]')&&x.closest('[id]')!==col?x.closest('[id]'):null;
      if(!x.id&&!sec){x.id='r'+(i+1);}var id=x.id||sec.id;
      h+='<li><a href="#'+id+'">'+x.textContent.trim().replace(/</g,'&lt;')+'</a></li>';});
    h+='</ol></div>';}
  h+='<div class="sb"><div class="st-t">Суммы и сроки 2027</div><dl class="st-n">'+
   '<dt>МРП</dt><dd><a href="'+base+'mzp-mrp-2027.html">4&nbsp;693 ₸</a></dd>'+
   '<dt>МЗП</dt><dd><a href="'+base+'mzp-mrp-2027.html">110&nbsp;000 ₸</a></dd>'+
   '<dt>Взносы ИП за себя</dt><dd><a href="'+base+'vznosy-ip-2027.html">29&nbsp;150 ₸ в месяц</a></dd>'+
   '<dt>Порог НДС</dt><dd><a href="'+base+'porog-nds-2027.html">46&nbsp;930&nbsp;000 ₸</a></dd>'+
   '<dt>Сроки</dt><dd><a href="'+base+'kalendar-2027.html">15 сдать, 25 заплатить</a></dd></dl></div>';
  h+='<div class="sb"><div class="st-t">Посчитать</div><ul class="st-k">'+
   '<li><a href="/kalkulyator-zarplaty.html">Зарплата: на руки и затраты</a></li>'+
   '<li><a href="'+base+'otpusknye-2027.html">Отпускные</a></li>'+
   '<li><a href="'+base+'bolnichnyj-2027.html">Больничный</a></li></ul></div>';
  a.innerHTML=h;m.appendChild(a);document.documentElement.classList.add('s2');
})();
