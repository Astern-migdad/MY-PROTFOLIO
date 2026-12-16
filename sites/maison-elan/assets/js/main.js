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

  // ===== GSAP animation system (gsap + ScrollTrigger + SplitText) =====
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGSAP = typeof window.gsap !== 'undefined';
  if(hasGSAP && typeof window.ScrollTrigger !== 'undefined'){
    window.gsap.registerPlugin(window.ScrollTrigger);
    if(typeof window.SplitText !== 'undefined'){ window.gsap.registerPlugin(window.SplitText); }
    window.gsap.config({ nullTargetWarn: false });
  }

  // Reveal-on-scroll via ScrollTrigger (fallback adds .in for CSS transition)
  var reveals = document.querySelectorAll('.reveal');
  function revealAll(){ reveals.forEach(function(el){ el.classList.add('in'); }); }

  if(hasGSAP && !reduceMotion){
    // 1. Section reveal: fade + rise (fromTo so GSAP controls start+end regardless of CSS)
    window.gsap.utils.toArray(reveals).forEach(function(el){
      window.gsap.fromTo(el, { y: 34, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 82%', once: true }
      });
    });
    // 2. Text reveal on headings: split words, stagger rise
    window.gsap.utils.toArray('h1.hero-title, h2.display, h3').forEach(function(el){
      // only if not inside a hero we handle separately, and reasonable length
      if(el.closest('.hero') && el.classList.contains('hero-title')) return; // handled by hero block
      try {
        if(window.SplitText && !el.dataset.split){
          var split = new window.SplitText(el, { type: 'lines,words', linesClass: 'split-line', wordsClass: 'split-word' });
          el.dataset.split = '1';
          window.gsap.from(split.words, {
            yPercent: 110, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.025,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true }
          });
        }
      } catch(e){ /* SplitText failed - leave heading as-is */ }
    });
    // 3. Staggered reveal of grid items inside revealed sections
    window.gsap.utils.toArray('.reveal').forEach(function(section){
      var items = section.querySelectorAll('.frame, .proj, .case, .room, .prod, .member, .person, .coach, .prop, .treat, .svc');
      if(items.length < 2) return;
      window.gsap.from(items, {
        y: 40, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: section, start: 'top 80%', once: true }
      });
    });
    // 4. Hero entrance: title words + copy/art rise
    var hero = document.querySelector('.hero');
    if(hero){
      var heroTitle = hero.querySelector('.hero-title');
      var heroParts = hero.querySelectorAll('.hero-copy, .hero-art, .hero-photo-wrap, .hero-meta, .kicker, .book-bar, .hero-fine');
      var tl = window.gsap.timeline({ defaults: { ease: 'power4.out' } });
      if(heroTitle && window.SplitText && !heroTitle.dataset.split){
        var hsplit = new window.SplitText(heroTitle, { type: 'lines,words', linesClass: 'split-line', wordsClass: 'split-word' });
        heroTitle.dataset.split = '1';
        tl.from(hsplit.words, { yPercent: 115, autoAlpha: 0, duration: 0.9, stagger: 0.04 });
      } else if(heroTitle){
        tl.from(heroTitle, { y: 30, autoAlpha: 0, duration: 0.9 });
      }
      tl.from(heroParts, { y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, '-=0.5');
    }
    // 5. Subtle parallax on hero photos and photo figures
    window.gsap.utils.toArray('.hero-art-img, .hero-photo-wrap img, .hero-photo').forEach(function(img){
      window.gsap.to(img, {
        yPercent: 14, ease: 'none',
        scrollTrigger: { trigger: img.closest('.hero, .hero-photo-wrap, .hero-art') || img, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
    // 6. Photo figure hover zoom already CSS; add scroll-linked fade for photo grids
    window.gsap.utils.toArray('.photo, .frame, .proj, .case, .room, .prod').forEach(function(fig){
      var img = fig.querySelector('img');
      if(!img) return;
      window.gsap.fromTo(img, { scale: 0.94 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: fig, start: 'top 90%', end: 'top 30%', scrub: true }
      });
    });
  } else if(reduceMotion){
    revealAll();
  } else if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    }, {threshold:0.16});
    reveals.forEach(function(el){ io.observe(el); });
  } else { revealAll(); }

  // ScrollTrigger refresh after fonts/images load
  if(hasGSAP && window.ScrollTrigger){
    window.addEventListener('load', function(){ window.ScrollTrigger.refresh(); });
    window.addEventListener('resize', function(){ window.ScrollTrigger.refresh(); });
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
