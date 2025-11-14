const products = [
card.innerHTML = `
<h4>${p.name}</h4>
<div class="price">$${p.price.toFixed(2)}</div>
<div class="actions">
<button class="btn" data-add="${p.id}">Add to Cart</button>
<button class="btn outline" data-wish="${p.id}">♡ Wishlist</button>
</div>`
productGrid.appendChild(card)
})
}


function renderWishlist(){
wishlistEl.innerHTML = ''
if(wishlist.length === 0) wishlistEl.innerHTML = '<li>No items in wishlist</li>'
wishlist.forEach(item =>{
const li = document.createElement('li')
li.textContent = item.name
const btn = document.createElement('button')
btn.className = 'btn small outline'
btn.textContent = 'Remove'
btn.onclick = ()=>{ wishlist = wishlist.filter(i=>i.id!==item.id); renderWishlist() }
li.appendChild(btn)
wishlistEl.appendChild(li)
})
}


function renderOrders(){
ordersEl.innerHTML = ''
if(orders.length === 0) ordersEl.innerHTML = '<li>No orders</li>'
orders.forEach(o=>{
const li = document.createElement('li')
li.textContent = `${o.id} — ${o.item} (${o.status})`
ordersEl.appendChild(li)
})
}


function renderReviews(){
reviewsEl.innerHTML = ''
reviews.forEach(r=>{
const d = document.createElement('div')
d.className = 'review'
d.innerHTML = `<strong>${r.name}</strong><p>${r.text}</p><small>⭐ ${r.rating}</small>`
reviewsEl.appendChild(d)
})
}


// Add event delegation for product buttons
productGrid.addEventListener('click', (e)=>{
const id = e.target.dataset.wish || e.target.dataset.add
if(!id) return
const prod = products.find(p=>p.id === Number(id))
if(e.target.dataset.wish !== undefined){
// add to wishlist
if(!wishlist.find(i=>i.id===prod.id)) wishlist.push(prod)
renderWishlist()
return
}
if(e.target.dataset.add !== undefined){
// create a mock order
const newOrder = { id: Date.now(), item: prod.name, status: 'Processing'