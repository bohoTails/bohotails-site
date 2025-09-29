
const state = {
  catalog:{},
  cart: JSON.parse(localStorage.getItem('boho_cart')||'[]')
};
const fmt = v => v.toFixed(2).replace('.',',');

function renderCartCount(){
  const n = state.cart.reduce((a,i)=>a+i.qty,0);
  document.querySelectorAll('[data-cart-count]').forEach(el=>el.textContent = n);
}

function addToCart(item){
  const found = state.cart.find(x=>x.id===item.id);
  if(found){ found.qty += 1; } else { state.cart.push({...item, qty:1}); }
  localStorage.setItem('boho_cart', JSON.stringify(state.cart));
  renderCartCount();
  alert('Adicionado ao carrinho.');
}

function openModal(p){
  const m = document.getElementById('modal');
  const box = m.querySelector('.modal-body');
  box.innerHTML = `
    <div class="modal-card">
      <img src="${p.image}" alt="${p.name}">
      <div class="pad">
        <button class="close" onclick="closeModal()">&times;</button>
        <div class="kicker">${p.cat} · ${p.style||''}</div>
        <h3>${p.name}</h3>
        <p>${p.desc||''}</p>
        <p class="price">€ ${fmt(p.price)}</p>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center">
          <button class="btn" onclick='addToCart(${JSON.stringify({id:""})});'>Adicionar</button>
        </div>
      </div>
    </div>
  `.replace('{"id":""}', JSON.stringify({id:p.id,name:p.name,price:p.price,image:p.image}));
  m.style.display='flex';
}
function closeModal(){ document.getElementById('modal').style.display='none'; }

function renderProducts(){
  const grid = document.getElementById('grid');
  let html = '';
  Object.entries(state.catalog).forEach(([cat,items])=>{
    html += `<div class="section"><div class="container">
      <div class="kicker">${cat}</div><h2>${cat}</h2>
      <div class="grid">`;
    items.forEach(p=>{
      html += `<div class="card">
        <img src="${p.image}" alt="${p.name}">
        <div class="pad">
          <div class="badge">${p.style||''}</div>
          <h3>${p.name}</h3>
          <p class="small">${p.desc||''}</p>
          <div style="display:flex; align-items:center; justify-content:space-between">
            <span class="price">€ ${fmt(p.price)}</span>
            <div>
              <button class="btn" onclick='addToCart(${JSON.stringify({id:"",name:"",price:0,image:""})});'>Comprar</button>
              <button class="btn ghost" onclick='openModal(${JSON.stringify({})})'>Ver</button>
            </div>
          </div>
        </div>
      </div>`
      .replace('{"id":"","name":"","price":0,"image":""}', JSON.stringify({id:p.id,name:p.name,price:p.price,image:p.image}))
      .replace('{}', JSON.stringify({...p, cat}));
    });
    html += `</div></div></div>`;
  });
  grid.innerHTML = html;
}

function renderCartPage(){
  const cartEl = document.getElementById('cart');
  if(!cartEl) return;
  if(state.cart.length===0){ cartEl.innerHTML = '<p>O teu carrinho está vazio.</p>'; return; }
  let total = 0;
  let rows = state.cart.map((i,idx)=>{
    total += i.price * i.qty;
    return `<tr>
      <td><img src="${i.image}" alt="" style="width:80px;height:60px;object-fit:cover;border-radius:8px"></td>
      <td>${i.name}</td>
      <td>€ ${fmt(i.price)}</td>
      <td>
        <button onclick="chgQty(${idx},-1)">-</button>
        ${i.qty}
        <button onclick="chgQty(${idx},1)">+</button>
      </td>
      <td>€ ${fmt(i.price*i.qty)}</td>
    </tr>`
  }).join('');
  cartEl.innerHTML = `
    <table style="width:100%; border-collapse:collapse">
      <thead><tr><th></th><th>Produto</th><th>Preço</th><th>Qtd</th><th>Total</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p style="text-align:right; font-weight:700">Total: € ${fmt(total)}</p>
    <p class="small">Checkout simulado. Quando tiveres Stripe/Shopify, ligamos este botão.</p>
    <button class="btn">Finalizar compra</button>
  `;
}
function chgQty(idx,delta){
  state.cart[idx].qty += delta;
  if(state.cart[idx].qty<=0) state.cart.splice(idx,1);
  localStorage.setItem('boho_cart', JSON.stringify(state.cart));
  renderCartPage(); renderCartCount();
}

async function boot(){
  const res = await fetch('assets/products.json');
  state.catalog = await res.json();
  renderProducts();
  renderCartCount();
  renderCartPage();
}
document.addEventListener('DOMContentLoaded', boot);
