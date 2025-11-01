const products = [
    { id: 1, name: "Bucket Mawar Merah", price: 150000, image:"gambar1.png "}, 
    { id: 2, name: "Bucket Tulip Putih Elegan", price: 120000, image:"gambar2.jpg"}, 
    { id: 3, name: "Bucket Lili Anggun", price : 180000, image:"gambar3.jpg"}, 
    { id: 4, name: "Bucket Peony Indah", price:1750000, image:"gambar4.jpg"}, 
    { id: 5, name: "Bucket Kombinasi", price:250000, image:"gambar5.jpg"},
        
];

let cart = [];

function renderProducts(){
    const container = document.getElementById("products");
    container.innerHTML = "";
    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'col-md-6 col-lg-4';
        card.innerHTML = `
        <div class="card shadow-sm">
        <img src="${p.image}" class="card-img-top" alt="${p.name}">
        <div class="card-body text-center">
        <h5>${p.name}</h5>
        <p class="text-muted">Rp${p.price.toLocaleString()}</p>
        <div class="d-flex justify-content-center mb-2">
            <input type="number" id="qty-${p.id}" min="1" value="1" class="form-control w-25 me-2 text-center">
            <button class="btn btn-success btn-sm" onclick="addToCart(${p.id})">Tambah</button>

        </div>
    </div>
 </div>
  `;
  container.appendChild(card);
    })
}
 
function addToCart(id){
    const qtyInput = document.getElementById(`qty-${id}`);
    const qty = parseInt (qtyInput.value);
    const product = products.find(p=> p.id === id);

    if(qty < 1 ) return alert("tidak valid ☹");

    const existing = cart.find( item => item.id === id);
    if (existing){
        existing.qty += qty;
    }else {
        cart.push({...product,qty});
}
updateSummary();
alert(`${product.name} berhasil ditambahkan ke keranjang🤗 `); 
}

function updateSummary(){
    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = cart.reduce((sum,i)=> sum + i.qty*i.price, 0);
    
document.getElementById('SummaryItems').innerText = totalItems;
document.getElementById('summaryTotal').innerText = totalPrice.toLocaleString();
document.getElementById('cartCount').innerText = totalItems;
}

document.getElementById('checkoutBtn').addEventListener('click', () => {
if(cart.length === 0) {
    alert("Keranjang masih Kosong 🤗");
} else{
    let total = cart.reduce((sum, i)=> sum + i.qty* i.price, 0);
    alert(`Terimakasih telah berbelanja di Aya Florist🌻\nTotal pembayaran: Rp  ${total.toLocaleString()}`);
    cart = [];
    updateSummary();
}

});
renderProducts();