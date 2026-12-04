(function(){
  var toggle=document.getElementById('nav-toggle'), header=document.getElementById('site-header');
  function setOpen(o){ header.classList.toggle('open',o); toggle.setAttribute('aria-expanded',o?'true':'false'); toggle.setAttribute('aria-label',o?'Close menu':'Open menu'); document.body.classList.toggle('menu-open',o); }
  if(toggle){ toggle.addEventListener('click',function(){ setOpen(!header.classList.contains('open')); }); }
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') setOpen(false); });
  Array.prototype.forEach.call(document.querySelectorAll('.dd-toggle'),function(b){ b.addEventListener('click',function(){ var p=b.parentNode, o=p.classList.toggle('open'); b.setAttribute('aria-expanded',o?'true':'false'); }); });
  window.addEventListener('resize',function(){ if(window.innerWidth>1100) setOpen(false); });
  var cc=document.getElementById('clean-carousel');
  if(cc){ var sl=cc.querySelectorAll('.clean-slide'), dots=document.querySelectorAll('.clean-dots i'), cur=0;
    function show(n){ cur=(n+sl.length)%sl.length; Array.prototype.forEach.call(sl,function(x,i){ x.hidden=(i!==cur); }); var sh=cc.closest('section').querySelector('.section-head'), c=sl[cur]; if(sh&&c){ var e=sh.querySelector('.eyebrow'),h=sh.querySelector('h2'),p=sh.querySelector('p'); if(e)e.innerHTML=c.getAttribute('data-eyebrow'); if(h)h.innerHTML=c.getAttribute('data-h2'); if(p)p.innerHTML=c.getAttribute('data-p'); } Array.prototype.forEach.call(dots,function(d,i){ d.classList.toggle('on',i===cur); }); }
    Array.prototype.forEach.call(document.querySelectorAll('.clean-arrow'),function(b){ b.addEventListener('click',function(){ show(cur+parseInt(b.getAttribute('data-dir'),10)); }); });
    Array.prototype.forEach.call(dots,function(d,i){ d.addEventListener('click',function(){ show(i); }); d.style.cursor='pointer'; }); }
  document.querySelectorAll('.plan-pill').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.plan-pill').forEach(function(x){x.classList.remove('on')});b.classList.add('on');var n=document.getElementById('plan-note');if(n)n.textContent='Selected: '+b.textContent+' ('+b.dataset.note+')';});});
window.addEventListener('message',function(e){
    if(e.origin!=='https://www.revivedhq.app'||!e.data) return;
    var f=document.getElementById('revived-lead-form');
    if(e.data.revivedLeadHeight&&f) f.style.height=e.data.revivedLeadHeight+'px';
    if(e.data.revivedLeadRedirect&&f){ f.parentNode.hidden=true; var d=document.getElementById('quote-done'); if(d){ d.hidden=false; d.scrollIntoView({behavior:'smooth',block:'center'}); } }
  });
})();
/* Live Google review count. Swaps the typed "193+ ... reviews" labels for the real number.
   Any failure (offline, function down, bad data) leaves the typed number alone. Cached 12h in the browser. */
(function () {
  var URL_ = 'https://mtgrnidrpmvjegqscwsp.supabase.co/functions/v1/review-count';
  var RE = /\b\d{3}\+(?=\s+(?:five-star\s+)?(?:Google\s+)?reviews)/g;
  function apply(n) {
    try {
      var label = n + '+';
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      var node;
      while ((node = w.nextNode())) {
        var p = node.parentNode && node.parentNode.nodeName;
        if (p === 'SCRIPT' || p === 'STYLE' || p === 'NOSCRIPT') continue;
        if (RE.test(node.nodeValue)) { RE.lastIndex = 0; node.nodeValue = node.nodeValue.replace(RE, label); }
        RE.lastIndex = 0;
      }
      var els = document.querySelectorAll('[aria-label*="reviews"]');
      for (var i = 0; i < els.length; i++) {
        var a = els[i].getAttribute('aria-label');
        if (RE.test(a)) els[i].setAttribute('aria-label', a.replace(RE, label));
        RE.lastIndex = 0;
      }
    } catch (e) {}
  }
  function ok(n) { return typeof n === 'number' && isFinite(n) && n >= 100 && n < 100000; }
  try {
    var c = JSON.parse(localStorage.getItem('rv_gcount') || 'null');
    if (c && ok(c.n)) { apply(c.n); if (Date.now() - c.t < 12 * 3600 * 1000) return; }
  } catch (e) {}
  try {
    fetch(URL_).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !ok(d.count)) return;
      apply(d.count);
      try { localStorage.setItem('rv_gcount', JSON.stringify({ n: d.count, t: Date.now() })); } catch (e) {}
    }).catch(function () {});
  } catch (e) {}
})();
