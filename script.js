
const products = [
    {id:1,name:"Premium Sneakers",category:"Fashion",price:4500,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"},
    {id:2,name:"Wireless Headphones",category:"Electronics",price:6500,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"},
    {id:3,name:"Luxury Watch",category:"Accessories",price:8500,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"},
    {id:4,name:"Classic Backpack",category:"Fashion",price:3200,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"},
    {id:5,name:"Smart Camera",category:"Electronics",price:12500,image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"},
    {id:6,name:"Stylish Sunglasses",category:"Accessories",price:1800,image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"},
    {id:7,name:"Modern T-Shirt",category:"Fashion",price:2200,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"},
    {id:8,name:"Bluetooth Speaker",category:"Electronics",price:5500,image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"}
];

let cart = [];
let wishlist = [];

const grid = document.getElementById("productGrid");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

function renderProducts() {
    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;
    const sort = document.getElementById("sort").value;

    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(search) &&
        (category === "All" || p.category === category)
    );

    if(sort === "low") filtered.sort((a,b)=>a.price-b.price);
    if(sort === "high") filtered.sort((a,b)=>b.price-a.price);

    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}">
            <div class="product-info">
                <small>${p.category}</small>
                <h3>${p.name}</h3>
                <p class="price">Rs. ${p.price.toLocaleString("en-PK")}</p>
                <div class="product-buttons">
                    <button class="add-btn" onclick="addToCart(${p.id})">
                        Add to Cart
                    </button>
                    <button class="wish-btn" onclick="toggleWish(${p.id})">
                        ${wishlist.includes(p.id) ? "❤️" : "♡"}
                    </button>
                </div>
            </div>
        </div>
    `).join("");

    if(!filtered.length) {
        grid.innerHTML = "<p>No products found.</p>";
    }
}

function addToCart(id) {
    const product = products.find(p=>p.id===id);
    const existing = cart.find(p=>p.id===id);

    if(existing) {
        existing.quantity++;
    } else {
        cart.push({...product,quantity:1});
    }

    updateCart();
}

function updateCart() {
    const items = document.getElementById("cartItems");

    items.innerHTML = cart.map(p=>`
        <div class="cart-item">
            <img src="${p.image}" alt="${p.name}">
            <div class="cart-item-info">
                <b>${p.name}</b>
                <p>Rs. ${p.price.toLocaleString("en-PK")}</p>
                <button onclick="changeQty(${p.id},-1)">−</button>
                <span>${p.quantity}</span>
                <button onclick="changeQty(${p.id},1)">+</button>
                <button onclick="removeItem(${p.id})">Remove</button>
            </div>
        </div>
    `).join("") || "<p>Your cart is empty.</p>";

    const count = cart.reduce((sum,p)=>sum+p.quantity,0);
    const total = cart.reduce((sum,p)=>sum+p.price*p.quantity,0);

    document.getElementById("cartCount").textContent=count;
    document.getElementById("subtotal").textContent=total.toLocaleString("en-PK");
}

function changeQty(id,amount) {
    const item = cart.find(p=>p.id===id);
    if(!item) return;

    item.quantity+=amount;
    if(item.quantity<=0) {
        removeItem(id);
        return;
    }
    updateCart();
}

function removeItem(id) {
    cart=cart.filter(p=>p.id!==id);
    updateCart();
}

function toggleWish(id) {
    wishlist = wishlist.includes(id)
        ? wishlist.filter(item=>item!==id)
        : [...wishlist,id];

    document.getElementById("wishCount").textContent=wishlist.length;
    renderProducts();
}

function openCart() {
    cartPanel.classList.add("active");
    overlay.classList.add("active");
}

function closeCart() {
    cartPanel.classList.remove("active");
    overlay.classList.remove("active");
}

document.getElementById("cartBtn").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);

document.getElementById("search").addEventListener("input",renderProducts);
document.getElementById("category").addEventListener("change",renderProducts);
document.getElementById("sort").addEventListener("change",renderProducts);

document.getElementById("menuBtn").addEventListener("click",()=>{
    document.getElementById("nav").classList.toggle("active");
});

document.getElementById("wishlistBtn").addEventListener("click",()=>{
    document.getElementById("search").value="";
    document.getElementById("category").value="All";

    grid.innerHTML = products
        .filter(p=>wishlist.includes(p.id))
        .map(p=>`
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}">
            <div class="product-info">
                <h3>${p.name}</h3>
                <p>Rs. ${p.price.toLocaleString("en-PK")}</p>
                <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        </div>
        `).join("") || "<p>Your wishlist is empty.</p>";

    document.getElementById("products").scrollIntoView();
});

document.getElementById("checkoutBtn").addEventListener("click",()=>{
    if(cart.length===0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Demo checkout! Real orders require a backend.");
});

document.getElementById("newsletterForm").addEventListener("submit",e=>{
    e.preventDefault();
    alert("Thank you for subscribing!");
    e.target.reset();
});

renderProducts();
updateCart();
