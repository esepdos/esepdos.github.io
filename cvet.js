/* ЗАГЛУШКА 15.12.2026: пока сайт закрыт, все страницы ведут на /zaglushka.html. Открыть сайт: ZAKRYTO=false (или убрать этот блок) и вернуть index.html, srednij-biznes.html. */
(function(){var ZAKRYTO=true,OPEN=['/zaglushka.html','/oferta.html','/oplata.html','/privacy.html','/terms.html'];if(ZAKRYTO&&OPEN.indexOf(location.pathname)<0){location.replace('/zaglushka.html')}})();
/* День и ночь на сайте EsepDos: два режима, первый заход по теме устройства, выбор в localStorage 'theme'. */
(function(){
  var D=document.documentElement, t;
  try{t=localStorage.getItem('theme')}catch(e){}
  if(t!=='dark'&&t!=='light')t=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';
  D.setAttribute('data-theme',t);
  var MOON='<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SUN='<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  function night(src){if(src.indexOf('/logo/logo.svg')>=0)return src.replace('/logo/logo.svg','/logo/logo-dark.svg');return src.replace(/(^|\/)logo\.svg/,'$1logo-noch-obvodka.svg')}
  function phone(src){return src.replace(/demo-phone-siniy-noch\.jpg/,'demo-phone-siniy.jpg')}
  function draw(btn){
    D.setAttribute('data-theme',t);
    var lg=document.querySelector('.brand img');
    if(lg){if(!lg.dataset.day)lg.dataset.day=lg.getAttribute('src');lg.setAttribute('src',t==='dark'?night(lg.dataset.day):lg.dataset.day)}
    var ph=document.querySelector('.hero-pic .phone img'); if(ph)ph.setAttribute('src',phone(ph.getAttribute('src')));
    if(btn){btn.setAttribute('aria-label',t==='dark'?'Включить светлую тему':'Включить тёмную тему');btn.title=btn.getAttribute('aria-label')}
    try{localStorage.setItem('theme',t)}catch(e){}
  }
  document.addEventListener('DOMContentLoaded',function(){
    var hw=document.querySelector('header .wrap'); if(!hw)return;
    var b=document.createElement('button'); b.type='button'; b.className='thbtn'; b.innerHTML=MOON+SUN;
    var hr=hw.querySelector('.hright');
    if(hr){var bg=hr.querySelector('.burger'); hr.insertBefore(b,bg||null)}
    else{var last=hw.lastElementChild,w=document.createElement('span');w.className='thw';
      if(last&&!last.classList.contains('brand')){hw.insertBefore(w,last);w.appendChild(b);w.appendChild(last)}else{hw.appendChild(w);w.appendChild(b)}}
    b.onclick=function(){t=t==='dark'?'light':'dark';draw(b)};
    draw(b);
  });
})();
