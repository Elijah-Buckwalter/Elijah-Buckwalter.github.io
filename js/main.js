(function(){
  var views={about:document.getElementById('v-about'),work:document.getElementById('v-work')};
  var links=document.querySelectorAll('[data-v]');
  function route(){
    var h=(location.hash||'').replace('#','');
    if(!views[h])h='about';
    for(var k in views)views[k].classList.toggle('on',k===h);
    links.forEach(function(a){if(a.dataset.v===h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    document.title=(h==='work'?'Work & Projects · ':'')+'Elijah Buckwalter';
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',route);route();
  var root=document.documentElement,tb=document.getElementById('theme-toggle');
  function paint(){var d=root.dataset.theme!=='light';tb.textContent=d?'\u2600':'\u263E';tb.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}
  tb.addEventListener('click',function(){
    root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
    try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}
    paint();
  });
  paint();
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
