(function(){
  var d=document,alle=function(s,e){return [].slice.call((e||d).querySelectorAll(s))};
  d.documentElement.classList.add('js');
  // Menü auf kleinen Bildschirmen
  var m=d.querySelector('.menue'),n=d.getElementById('menue');m.hidden=false;
  function auf(b){m.setAttribute('aria-expanded',String(b));n.classList.toggle('offen',b);m.textContent=b?'Schließen':'Menü'}
  m.addEventListener('click',function(){auf(m.getAttribute('aria-expanded')!=='true')});
  n.addEventListener('click',function(e){if(e.target.closest('a'))auf(false)});
  // Untermenüs mit Tastatur und Touch
  var u=alle('.unter');
  function zu(ausser){u.forEach(function(x){if(x!==ausser){x.classList.remove('offen');x.querySelector('button').setAttribute('aria-expanded','false')}})}
  u.forEach(function(x){x.querySelector('button').addEventListener('click',function(){var o=!x.classList.contains('offen');zu(x);x.classList.toggle('offen',o);this.setAttribute('aria-expanded',String(o))})});
  d.addEventListener('click',function(e){if(!e.target.closest('.unter'))zu()});
  n.addEventListener('focusout',function(e){if(e.relatedTarget&&!e.relatedTarget.closest('.unter.offen'))zu()});
  d.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var o=d.querySelector('.unter.offen');if(o){zu();o.querySelector('button').focus()}else if(n.classList.contains('offen')){auf(false);m.focus()}});
  // Wochenplan: heute hervorheben, nach Gruppe filtern
  var w=d.querySelector('.woche');
  if(w){
    var h=w.querySelector('[data-tag="'+new Date().getDay()+'"]');if(h)h.classList.add('heute');
    var g=d.querySelector('.wahl');g.hidden=false;
    var zeig=function(r){
      alle('button',g).forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.wer===r))});
      alle('section',w).forEach(function(s){var t=0;alle('li',s).forEach(function(l){var ja=!r||l.dataset.wer===r;l.hidden=!ja;if(ja)t++});s.querySelector('.keins').hidden=t>0});
    };
    alle('button',g).forEach(function(b){b.addEventListener('click',function(){zeig(b.dataset.wer)})});
    var r=new URLSearchParams(location.search).get('wer');zeig(r==='kinder'||r==='gross'?r:'');
  }
  // Termine nach Region
  var k=d.querySelector('.region');
  if(k){
    k.hidden=false;
    var f=function(r){alle('button',k).forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.region===r))});alle('.kalender li').forEach(function(l){l.hidden=!!r&&l.dataset.region.split(' ').indexOf(r)<0})};
    alle('button',k).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.region)})});f('BY');
  }
})();
