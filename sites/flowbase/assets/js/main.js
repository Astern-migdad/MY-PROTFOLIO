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

  // Enhanced reveal-on-scroll using Motion (spring physics), graceful fallback
  var reveals = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function revealAll(){ reveals.forEach(function(el){ el.classList.add('in'); }); }

  if(!reveals.length){ /* nothing to reveal */ }
  else if(reduceMotion){ revealAll(); }
  else if(window.Motion && typeof window.Motion.inView === 'function'){
    // Motion-powered reveal: animate opacity + translateY with a spring
    reveals.forEach(function(el){
      // start hidden via inline style so Motion controls it (disable CSS transition to avoid conflict)
      el.style.opacity = '0';
      el.style.transform = 'translateY(26px)';
      el.style.transition = 'none';
      el.style.willChange = 'opacity, transform';
      var done = false;
      window.Motion.inView(el, function(){
        if(done) return; done = true;
        window.Motion.animate(el, { opacity: 1, y: 0 }, {
          type: 'spring', stiffness: 120, damping: 20, mass: 0.8,
          onComplete: function(){
            el.style.willChange = 'auto';
            el.classList.add('in');
          }
        });
      }, { amount: 0.15, margin: '0px 0px -8% 0px' });
    });
  }
  else if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, {threshold:0.16});
    reveals.forEach(function(el){ io.observe(el); });
  }
  else { revealAll(); }

  // Hero entrance (Motion): fade + rise the hero copy/art on load, only when motion is allowed
  (function(){
    var hero = document.querySelector('.hero');
    if(!hero || reduceMotion) return;
    if(!(window.Motion && typeof window.Motion.animate === 'function')) return;
    var parts = hero.querySelectorAll('.hero-copy, .hero-art, .hero-photo-wrap, .hero-meta, .kicker');
    parts.forEach(function(el){
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'none';
    });
    window.Motion.animate(parts, { opacity: 1, y: 0 }, {
      type: 'spring', stiffness: 110, damping: 18, mass: 0.7,
      delay: window.Motion.stagger ? window.Motion.stagger(70) : 0,
      onComplete: function(){ parts.forEach(function(el){ el.style.willChange='auto'; }); }
    });
  })();

  // Staggered reveal for grid items within revealed sections (subtle, adds real polish)
  (function(){
    if(reduceMotion || !(window.Motion && typeof window.Motion.inView === 'function')) return;
    document.querySelectorAll('.reveal').forEach(function(section){
      var items = section.querySelectorAll('.frame, .proj, .case, .room, .prod, .member, .person, .coach, .prop, .work-grid > *, .case-grid > *, .room-grid > *, .prod-grid > *');
      if(items.length < 2) return;
      items.forEach(function(el){ el.style.opacity='0'; el.style.transform='translateY(18px)'; el.style.transition='none'; });
      var done=false;
      window.Motion.inView(section, function(){
        if(done) return; done=true;
        window.Motion.animate(items, { opacity:1, y:0 }, {
          type:'spring', stiffness:110, damping:16, mass:0.7,
          delay: window.Motion.stagger ? window.Motion.stagger(60) : 0
        });
      }, { amount:0.12 });
    });
  })();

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
