// 7ONE Shoes & Accessories — real product listing supplied by the store.
const STORE = {
  whatsappNumber: "91XXXXXXXXXX", // Replace with store WhatsApp number (country code + number)
  storeName: "7ONE Shoes & Accessories",
  currency: "₹"
};

// Only the selected 4th product is listed.
const products = [
 {id:1,name:"White & Black Casual Shoe",category:"Casual",price:1439,originalPrice:1599,discount:"10% OFF",size:"6, 7, 8, 9, 10",tag:"10% OFF",image:"product-samba.jpeg",desc:"White and black casual low-top shoe. Please confirm size availability with 7ONE before ordering."},
 {id:2,name:"Red Sports Sneaker",category:"Sports",price:1619,originalPrice:1799,discount:"10% OFF",size:"6, 7, 8, 9, 10",tag:"10% OFF",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",desc:"Bold red sports sneaker for an energetic everyday look. Please confirm stock before ordering."},
 {id:3,name:"Black Performance Sneaker",category:"Sports",price:1799,originalPrice:1999,discount:"10% OFF",size:"6, 7, 8, 9, 10",tag:"10% OFF",image:"https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",desc:"Versatile black sneaker with a sporty look. Please confirm stock before ordering."},
 {id:4,name:"White Everyday Sneaker",category:"Sneakers",price:1349,originalPrice:1499,discount:"10% OFF",size:"6, 7, 8, 9, 10",tag:"10% OFF",image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85",desc:"Clean white everyday sneaker style. Please confirm stock before ordering."}
];
let cart = [];
let activeCategory = "All";
const money = n => STORE.currency + Number(n).toLocaleString("en-IN");
const grid = document.getElementById("productGrid");
function renderProducts(){
 const term=document.getElementById("search").value.toLowerCase();
 const list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(p.name+" "+p.category).toLowerCase().includes(term));
 grid.innerHTML=list.length?list.map(p=>`<article class="product-card" data-id="${p.id}"><div class="product-image"><span class="product-tag">${p.tag}</span><img src="${p.image}" alt="${p.name}" loading="lazy"></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="price">${money(p.price)} <del class="old-price">${money(p.originalPrice)}</del></div><small class="discount-note">${p.discount} · You save ${money(p.originalPrice-p.price)}</small><br><small>Sizes: ${p.size}</small></div></article>`).join(""):'<p>No products found. Try another search.</p>';
 grid.querySelectorAll(".product-card").forEach(card=>card.addEventListener("click",()=>showProduct(+card.dataset.id)));
}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
document.getElementById("search").addEventListener("input",renderProducts);
function showProduct(id){const p=products.find(x=>x.id===id);document.getElementById("modalContent").innerHTML=`<div class="modal-content"><img src="${p.image}" alt="${p.name}"><div><span class="product-category">${p.category}</span><h2>${p.name}</h2><b>${money(p.price)}</b> <del class="old-price">${money(p.originalPrice)}</del><p class="discount-note">${p.discount} · You save ${money(p.originalPrice-p.price)}</p><p>${p.desc}</p><p>Available sizes: ${p.size}</p><label for="sizeChoice">Choose size</label><select class="size-select" id="sizeChoice">${p.size.split(",").map(s=>`<option>${s.trim()}</option>`).join("")}</select><button class="gold-button full" id="addProduct">ADD TO BAG +</button></div></div>`;document.getElementById("productModal").classList.add("show");document.getElementById("addProduct").onclick=()=>{addToCart(p.id,document.getElementById("sizeChoice").value);document.getElementById("productModal").classList.remove("show");openCart();};}
function addToCart(id,size){const p=products.find(x=>x.id===id);cart.push({...p,size});renderCart();}
function renderCart(){document.getElementById("cartCount").textContent=cart.length;document.getElementById("cartTotal").textContent=money(cart.reduce((s,p)=>s+p.price,0));document.getElementById("cartItems").innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-row"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>Size: ${p.size} · ${money(p.price)}</small></div><button class="remove" data-remove="${i}">Remove</button></div>`).join(""):'<p class="empty">Your bag is waiting for something good.</p>';document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);renderCart();});}
function openCart(){document.getElementById("cartPanel").classList.add("open");document.getElementById("overlay").classList.add("show");}
function closeCart(){document.getElementById("cartPanel").classList.remove("open");document.getElementById("overlay").classList.remove("show");}
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;document.getElementById("overlay").onclick=closeCart;
document.getElementById("closeModal").onclick=()=>document.getElementById("productModal").classList.remove("show");
document.getElementById("checkout").onclick=()=>{if(!cart.length){alert("Your bag is empty.");return;}const lines=cart.map(p=>`• ${p.name} | Size ${p.size} | ${money(p.price)}`).join("\n");const total=cart.reduce((s,p)=>s+p.price,0);const msg=`Hello ${STORE.storeName}! I would like to enquire about:\n${lines}\nEstimated subtotal: ${money(total)}\nPlease confirm availability.`;sendWhatsApp(msg);};
function sendWhatsApp(message){if(!STORE.whatsappNumber||STORE.whatsappNumber.includes("X")){alert("Please add your store WhatsApp number in script.js before using WhatsApp orders.");return;}window.open(`https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`,"_blank","noopener");}
document.getElementById("whatsappLink").onclick=e=>{e.preventDefault();sendWhatsApp("Hello 7ONE! I would like to know more about your shoes and accessories.");};
document.getElementById("hoursContact").onclick=e=>{e.preventDefault();sendWhatsApp("Hello 7ONE! Please share your store opening hours.");};
document.getElementById("menuToggle").onclick=()=>document.getElementById("nav").classList.toggle("show");
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("show")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
