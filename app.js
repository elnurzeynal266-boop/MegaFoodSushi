let menuProducts = JSON.parse(localStorage.getItem('custom_menu')) || [
    // --- SUSHİ (Əvvəlki istəyinizə əsasən saxlanıldı) ---
    { id: 1, name: "Filadelfiya Roll", category: "sushi", price: 12.00, img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500" },
    { id: 2, name: "Kaliforniya Roll", category: "sushi", price: 10.00, img: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=500" },

    // --- BLİNÇİKLƏR (DUZLU & ŞİRİN) ---
    { id: 3, name: "Toyuqlu Göbələkli Pendirli Blinçik", category: "fastfood", price: 4.90, img: "https://evdar.az/wp-content/uploads/Toyuqlu-V%C9%99-Gob%C9%99l%C9%99kli-Blincikl%C9%99r-1170x650.jpg" },
   // { id: 4, name: "Qızıl Başlıqlı Blinçik", category: "fastfood", price: 4.50, img: "https://images.unsplash.com/photo-1622484211148-7163014d71ee?w=500" },
    { id: 5, name: "Bananlı Şokoladlı Blinçik", category: "deserts", price: 5.00, img: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=500" },
    { id: 6, name: "Çiyələkli Nutellalı Blinçik", category: "deserts", price: 5.00, img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500" },

    // --- SALATLAR ---
    { id: 7, name: "Sezar Salatı Toyuq ilə", category: "fastfood", price: 5.00, img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500" },
    { id: 8, name: "Krab Salatı", category: "fastfood", price: 4.00, img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500" },
    //{ id: 9, name: "Kimçi Salatı", category: "fastfood", price: 3.50, img: "https://images.unsplash.com/photo-1627662236973-4f8259fa2441?w=500" },

    // --- QƏLYANALTI L AR ---
    { id: 10, name: "Kartof Fri", category: "fastfood", price: 3.00, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500" },
    { id: 11, name: "Nuggets", category: "fastfood", price: 5.00, img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500" },
    { id: 12, name: "Pendir Çubuqları", category: "fastfood", price: 5.00, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3UCdZCQMPoRP2ZdLdevPn84SpdqbXG2XaXctrBOhcPOYGxQqaMhyB8m3_&s=10://images.unsplash.com/photo-1531749668029-2db88e4b76ce?w=500" },
    { id: 13, name: "Soğan Çipsi", category: "fastfood", price: 3.00, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ62gxnu5Wz3X0x1aZ3tr8rRY5Tp6KgaoXRsa6iYOOQ7-crQ7nR1AKsxp3I&s=10://images.unsplash.com/photo-1639024471283-2bc7b3c6a267?w=500" },

    // --- İÇKİLƏR & COFFEE ---
    { id: 14, name: "Coca-Cola (0.33L)", category: "drinks", price: 1.50, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500" },
    { id: 15, name: "Fanta (0.33L)", category: "drinks", price: 1.50, img: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=500" },
   // { id: 16, name: "Ayran (0.33L)", category: "drinks", price: 1.00, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSThMIaAkOGNbgrVZxccP4hZKWimlcwLUb4cwyd4HhjiA&s=10" },
    { id: 17, name: "Cappuccino", category: "drinks", price: 3.00, img: "https://www.gourmetkava.cz/modules/ph_simpleblog/featured/75.jpg" },
    { id: 18, name: "Latte", category: "drinks", price: 3.00, img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500" }
];

let cart = [];

function displayMenu(products) {
    const container = document.getElementById("menu-container");
    container.innerHTML = "";
    products.forEach(product => {
        container.innerHTML += `
            <div class="menu-card">
                <img src="${product.img}" alt="${product.name}">
                <h3 style="margin-top:15px; font-size: 18px; height: 44px; overflow: hidden;">${product.name}</h3>
                <p style="color: #00f3ff; font-weight: bold; margin: 10px 0;">${product.price.toFixed(2)} AZN</p>
                <button class="tab-btn" onclick="addToCart(${product.id})">Səbətə At</button>
            </div>
        `;
    });
}

function toggleCart() { document.getElementById("cartSidebar").classList.toggle("open"); }

function addToCart(id) {
    const product = menuProducts.find(p => p.id === id);
    cart.push(product);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById("cart-count").innerText = cart.length;
    const container = document.getElementById("cart-items-container");
    container.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        container.innerHTML += `
            <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:14px;">
                <span>🍱 ${item.name}</span>
                <span style="color:#00f3ff; font-weight:bold;">${item.price.toFixed(2)} AZN</span>
            </div>`;
    });
    document.getElementById("total-price").innerText = total.toFixed(2);
}

function sendOrderLocal() {
    if(cart.length === 0) return alert("Səbət boşdur!");
    
    let currentOrders = JSON.parse(localStorage.getItem('restoran_orders')) || [];
    
    const newOrder = {
        id: Math.floor(Math.random() * 1000),
        table: "Masa " + Math.floor(Math.random() * 10 + 1),
        items: cart.map(item => item.name).join(", "),
        total: cart.reduce((sum, item) => sum + item.price, 0).toFixed(2),
        status: "gozleyen"
    };
    
    currentOrders.push(newOrder);
    localStorage.setItem('restoran_orders', JSON.stringify(currentOrders));
    
    alert("Sifarişiniz uğurla göndərildi! İşçi Panelinə keçdi.");
    cart = [];
    updateCartUI();
    toggleCart();
}

function filterMenu(category) {
    const buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");

    if (category === 'all') displayMenu(menuProducts);
    else displayMenu(menuProducts.filter(p => p.category === category));
}

window.onload = () => displayMenu(menuProducts);