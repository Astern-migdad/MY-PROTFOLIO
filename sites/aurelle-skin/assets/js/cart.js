(function(){
  "use strict";
  var items = [];
  var grid = document.getElementById('prodGrid');
  var drawer = document.getElementById('cartDrawer');
  var scrim = document.getElementById('cartScrim');
  var listEl = document.getElementById('cartItems');
  var emptyEl = document.getElementById('cartEmpty');
  var countEl = document.getElementById('bagCount');
  var totalEl = document.getElementById('cartTotal');
  var checkout = document.getElementById('checkoutBtn');
  var bagBtn = document.getElementById('bagBtn');
  var closeBtn = document.getElementById('cartClose');

  function money(n){ return '€' + n; }
  function render(){
    countEl.textContent = items.length;
    var total = items.reduce(function(s,i){ return s + i.price; }, 0);
    totalEl.textContent = money(total);
    listEl.innerHTML = '';
    items.forEach(function(it, idx){
      var li = document.createElement('li');
      li.className = 'cart-item';
      li.innerHTML = '<span class="ci-name">'+it.name+'</span><span class="ci-price">'+money(it.price)+'</span><button class="ci-remove" type="button" aria-label="Remove '+it.name+'">Remove</button>';
      li.querySelector('.ci-remove').addEventListener('click', function(){ items.splice(idx,1); render(); });
      listEl.appendChild(li);
    });
    emptyEl.style.display = items.length ? 'none' : 'block';
    checkout.disabled = items.length === 0;
  }
  function openDrawer(){
    drawer.classList.add('open'); drawer.setAttribute('aria-hidden','false');
    bagBtn.setAttribute('aria-expanded','true');
    if(scrim){ scrim.hidden = false; }
  }
  function closeDrawer(){
    drawer.classList.remove('open'); drawer.setAttribute('aria-hidden','true');
    bagBtn.setAttribute('aria-expanded','false');
    if(scrim){ scrim.hidden = true; }
  }
  if(grid){
    grid.addEventListener('click', function(e){
      var btn = e.target.closest('.add');
      if(!btn) return;
      var card = btn.closest('.prod');
      items.push({ name: card.getAttribute('data-name'), price: parseInt(card.getAttribute('data-price'),10) });
      render(); openDrawer();
    });
  }
  if(bagBtn) bagBtn.addEventListener('click', openDrawer);
  if(closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if(scrim) scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeDrawer(); });
  if(checkout) checkout.addEventListener('click', function(){
    alert('This is a demonstration storefront — no payment is processed and nothing is ordered.');
  });
  render();
})();
