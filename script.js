// 7ONE website setup: edit the settings and sample products below before publishing.
const STORE = {
  // Replace with your WhatsApp number including country code, digits only. Example: 919876543210
  whatsappNumber: "91XXXXXXXXXX",
  storeName: "7ONE Shoes & Accessories",
  currency: "₹"
};

// SAMPLE PRODUCTS — replace names, prices, sizes and image URLs with your real inventory.
const products = [
 {id:1,name:"Velocity Runner",category:"Sports",price:2499,size:"6, 7, 8, 9",tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",desc:"A sporty everyday look with a bold finish."},
 {id:2,name:"Street Classic",category:"Sneakers",price:2199,size:"6, 7, 8, 9",tag:"NEW",image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=800&q=85",desc:"Easy-to-style sneakers for everyday outfits."},
 {id:3,name:"Urban Comfort",category:"Casual",price:1899,size:"6, 7, 8, 9",tag:"POPULAR",image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=85",desc:"A versatile casual pair for daily wear."},
 {id:4,name:"Air Motion",category:"Sports",price:2699,size:"6, 7, 8, 9, 10",tag:"SPORT",image:"https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=85",desc:"A fresh athletic-inspired style."},
 {id:5,name:"Daily Low Top",category:"Sneakers",price:1999,size:"6, 7, 8, 9",tag:"TRENDING",image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=85",desc:"Clean lines that pair with almost anything."},
 {id:6,name:"Flex Walk",category:"Casual",price:1599,size:"6, 7, 8, 9",tag:"COMFORT",image:"https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=85",desc:"A simple style for everyday movement."},
 {id:7,name:"Shoe Care Kit",category:"Accessories",price:499,size:"One size",tag:"ESSENTIAL",image:"https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=85",desc:"A sample accessory listing. Replace with your actual product."},
 {id:8,name:"Sport Street",category:"Sports",price:2299,size:"6, 7, 8, 9",tag:"FRESH PICK",image:"https://images.unsplash.com/photo-1465453869711-7e174808ace9?auto=format&fit=crop&w=800&q=85",desc:"Sport-inspired style for your daily rotation."}
];
let cart = [];
let activeCategory = "All";
const money = n => STORE.currency + Number(n).toLocaleString("en-IN");
const grid = document.getElementById("productGrid");
function renderProducts(){
 const term=document.getElementById("search").value.toLowerCase();
 const list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(p.name+" "+p.category).toLowerCase().includes(term));
 grid.innerHTML=list.length?list.map(p=>`<article class="product-card" data-id="${p.id}"><div class="product-image"><span class="product-tag">${p.tag}</span><img src="${p.image}" alt="${p.name}" loading="lazy"></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="price">${money(p.price)}</div><small>Sizes: ${p.size}</small></div></article>`).join(""):'<p>No products found. Try another search.</p>';
 grid.querySelectorAll(".product-card").forEach(card=>card.addEventListener("click",()=>showProduct(+card.dataset.id)));
}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
document.getElementById("search").addEventListener("input",renderProducts);
function showProduct(id){const p=products.find(x=>x.id===id);document.getElementById("modalContent").innerHTML=`<div class="modal-content"><img src="${p.image}" alt="${p.name}"><div><span class="product-category">${p.category}</span><h2>${p.name}</h2><b>${money(p.price)}</b><p>${p.desc}</p><p>Available sizes: ${p.size}</p><label for="sizeChoice">Choose size</label><select class="size-select" id="sizeChoice">${p.size.split(",").map(s=>`<option>${s.trim()}</option>`).join("")}</select><button class="gold-button full" id="addProduct">ADD TO BAG +</button></div></div>`;document.getElementById("productModal").classList.add("show");document.getElementById("addProduct").onclick=()=>{addToCart(p.id,document.getElementById("sizeChoice").value);document.getElementById("productModal").classList.remove("show");openCart();};}
function addToCart(id,size){const p=products.find(x=>x.id===id);cart.push({...p,size});renderCart();}
function renderCart(){document.getElementById("cartCount").textContent=cart.length;document.getElementById("cartTotal").textContent=money(cart.reduce((s,p)=>s+p.price,0));document.getElementById("cartItems").innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-row"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>Size: ${p.size} · ${money(p.price)}</small></div><button class="remove" data-remove="${i}">Remove</button></div>`).join(""):'<p class="empty">Your bag is waiting for something good.</p>';document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);renderCart();});}
function openCart(){document.getElementById("cartPanel").classList.add("open");document.getElementById("overlay").classList.add("show");}
function closeCart(){document.getElementById("cartPanel").classList.remove("open");document.getElementById("overlay").classList.remove("show");}
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;document.getElementById("overlay").onclick=closeCart;
document.getElementById("closeModal").onclick=()=>document.getElementById("productModal").classList.remove("show");
document.getElementById("checkout").onclick=()=>{if(!cart.length){alert("Your bag is empty.");return;}const lines=cart.map(p=>`• ${p.name} | Size ${p.size} | ${money(p.price)}`).join("\n");const total=cart.reduce((s,p)=>s+p.price,0);const msg=`Hello ${STORE.storeName}! I would like to enquire about:\n${lines}\nEstimated subtotal: ${money(total)}\nPlease confirm availability.`;sendWhatsApp(msg);};
function sendWhatsApp(message){if(!STORE.whatsappNumber||STORE.whatsappNumber.includes("X")){alert("Please add your store WhatsApp number in script.js (STORE.whatsappNumber) before using WhatsApp orders.");return;}window.open(`https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`,"_blank","noopener");}
document.getElementById("whatsappLink").onclick=e=>{e.preventDefault();sendWhatsApp("Hello 7ONE! I would like to know more about your shoes and accessories.");};
document.getElementById("hoursContact").onclick=e=>{e.preventDefault();sendWhatsApp("Hello 7ONE! Please share your store opening hours.");};
document.getElementById("menuToggle").onclick=()=>document.getElementById("nav").classList.toggle("show");
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("show")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
