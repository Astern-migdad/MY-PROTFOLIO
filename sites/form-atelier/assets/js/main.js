(function(){
  "use strict";
  var header = document.getElementById('siteHeader');
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('primaryNav');

  // Sticky header state
  function onScroll(){
    if(!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // Mobile nav
  if(toggle && nav){
    function closeNav(){ nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Open menu'); }
    function openNav(){ nav.classList.add('open'); toggle.setAttribute('aria-expanded','true'); toggle.setAttribute('aria-label','Close menu'); }
    toggle.addEventListener('click', function(){
      if(nav.classList.contains('open')) closeNav(); else openNav();
    });
    nav.addEventListener('click', function(e){
      if(e.target.tagName === 'A') closeNav();
    });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeNav(); });
  }

  // Footer year
  var y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();

  // Sparse reveal-on-scroll (only marked elements)
  var reveals = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && reveals.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, {threshold:0.16});
    reveals.forEach(function(el){ io.observe(el); });
  } else {
    reveals.forEach(function(el){ el.classList.add('in'); });
  }

  // Menu tabs
  var tabs = document.querySelectorAll('.tab');
  var list = document.getElementById('menuList');
  if(tabs.length && list){
    tabs.forEach(function(tab){
      tab.addEventListener('click', function(){
        tabs.forEach(function(t){ t.classList.remove('is-active'); t.setAttribute('aria-selected','false'); });
        tab.classList.add('is-active'); tab.setAttribute('aria-selected','true');
        var cat = tab.getAttribute('data-cat');
        list.querySelectorAll('.dish').forEach(function(d){
          d.hidden = cat ? d.getAttribute('data-cat') !== cat : false;
        });
      });
    });
  }

  // Demo form handling (never sends data)
  document.querySelectorAll('form[data-demo], #resForm').forEach(function(form){
    if(form.dataset.bound) return; form.dataset.bound = '1';
    var note = form.querySelector('.form-note');
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var ok = true;
      form.querySelectorAll('[required]').forEach(function(f){
        var wrap = f.closest('.field');
        var valid = f.value.trim() !== '' && (f.type!=='email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
        if(!valid){ ok = false; if(wrap) wrap.classList.add('invalid'); }
        else if(wrap){ wrap.classList.remove('invalid'); }
      });
      if(!ok){ if(note){ note.className='form-note err'; note.textContent='Please complete the required fields.'; } return; }
      if(note){ note.className='form-note ok'; note.textContent='Thanks — this is a demo, so nothing was sent. Use the email link above to enquire for real.'; }
      form.reset();
    });
    form.querySelectorAll('input,select,textarea').forEach(function(f){
      f.addEventListener('input', function(){ var w=f.closest('.field'); if(w) w.classList.remove('invalid'); });
    });
  });
})();
