const noelCategories = {
    log: {
        titleVi: "Bánh khúc cây & Panettone",
        titleEn: "Yule Log & Panettone",
        products: [
            { id: "noel-log-1", nameVi: "Bánh khúc cây dâu", nameEn: "Strawberry Yule Log", price: 520000, weight: "900g", image: "../images/noel-2026.png", descVi: "Cuộn bông lan mềm, kem vanille và dâu tươi.", descEn: "Soft sponge, vanilla cream and fresh strawberries." },
            { id: "noel-log-2", nameVi: "Bánh Panettone Noel", nameEn: "Christmas Panettone", price: 380000, weight: "500g", image: "../images/products/pavlova.jpg", descVi: "Bánh nướng hương trái cây, hạt và rượu rum nhẹ.", descEn: "Festive fruit, nuts and delicate rum aroma." }
        ]
    },
    gift: {
        titleVi: "Hộp quà bất ngờ",
        titleEn: "Surprise Gift Box",
        products: [
            { id: "noel-gift-1", nameVi: "Hộp quà Noel VANILLE", nameEn: "VANILLE Christmas Gift Box", price: 650000, weight: "Hộp quà", image: "../images/noel-2026.png", descVi: "Hộp bánh chọn lọc cho mùa lễ hội.", descEn: "A curated festive pastry gift box." },
            { id: "noel-gift-2", nameVi: "Set bánh Noel cao cấp", nameEn: "Premium Christmas Set", price: 890000, weight: "Hộp cao cấp", image: "../images/products/cake-sveta.jpg", descVi: "Bộ quà sang trọng dành tặng người thân.", descEn: "An elegant collection for loved ones." }
        ]
    },
    tea: {
        titleVi: "Tea break & Hộp tiệc",
        titleEn: "Tea Break & Party Box",
        products: [
            { id: "noel-tea-1", nameVi: "Tea Break Giáng Sinh", nameEn: "Christmas Tea Break", price: 420000, weight: "Hộp 8 phần", image: "../images/products/nougat-tart.jpg", descVi: "Món ngọt nhỏ cho buổi gặp mặt mùa lễ.", descEn: "Sweet petite treats for festive gatherings." },
            { id: "noel-tea-2", nameVi: "Hộp tiệc Pâtisserie", nameEn: "Pâtisserie Party Box", price: 760000, weight: "Hộp 12 phần", image: "../images/products/financier.jpg", descVi: "Kết hợp bánh nhỏ, tart và macaron.", descEn: "Petite cakes, tarts and macarons." }
        ]
    },
    cookie: {
        titleVi: "Bánh quy & Birthday cake",
        titleEn: "Cookies & Birthday Cake",
        products: [
            { id: "noel-cookie-1", nameVi: "Bánh quy Giáng Sinh", nameEn: "Christmas Cookies", price: 280000, weight: "Hộp 500g", image: "../images/products/butter-cookies.jpg", descVi: "Bánh quy bơ trang trí Noel.", descEn: "Festive butter cookies." },
            { id: "noel-cookie-2", nameVi: "Birthday cake Noel", nameEn: "Christmas Birthday Cake", price: 720000, weight: "1000g", image: "../images/products/strawberry-vanilla-cake.jpg", descVi: "Bánh kem sinh nhật trang trí mùa lễ.", descEn: "A celebratory Christmas birthday cake." }
        ]
    }
};

const CART_KEY = "vanilleCart";
let currentLang = localStorage.getItem("language") || "vi";

function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch (error) { return []; }
}

function updateCartCount() {
    const count = document.getElementById("cart-count");
    if (!count) return;
    count.textContent = getCart().reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
}

function updatePageLanguage() {
    const isEnglish = currentLang === "en";
    document.querySelector(".noel-hero p").textContent =
        isEnglish ? "CHRISTMAS COLLECTION 2026" : "BỘ SƯU TẬP GIÁNG SINH 2026";
    document.querySelector(".noel-hero h1").textContent =
        isEnglish ? "Christmas 2026" : "Noel 2026";
    document.querySelectorAll(".category-tab").forEach(button => {
        const key = button.dataset.category;
        const labels = {
            log: isEnglish ? "YULE LOG &<br>PANETTONE" : "BÁNH KHÚC CÂY<br>&amp; PANETTONE",
            gift: isEnglish ? "SURPRISE<br>GIFT BOX" : "HỘP QUÀ<br>BẤT NGỜ",
            tea: isEnglish ? "TEA BREAK<br>PARTY BOX" : "TEA BREAK<br>HỘP TIỆC",
            cookie: isEnglish ? "COOKIES &amp;<br>BIRTHDAY CAKE" : "BÁNH QUY &amp;<br>BIRTHDAY CAKE"
        };
        button.innerHTML = labels[key];
    });
    const navItems = document.querySelectorAll(".desktop-nav a");
    const labels = isEnglish
        ? ["Home", "Products", "Christmas 2026", "About", "Store information", "Contact"]
        : ["Trang chủ", "Sản phẩm", "Noel 2026", "Giới thiệu", "Thông tin cửa hàng", "Liên hệ"];
    navItems.forEach((item, index) => item.textContent = labels[index]);
    document.querySelector(".cart-pill span").textContent = isEnglish ? "Shopping cart" : "Giỏ hàng";
    document.querySelector(".site-footer p").textContent =
        isEnglish ? "A little sweetness in every moment." : "Ngọt ngào trong từng khoảnh khắc.";
}

function formatPrice(price) {
    return Number(price).toLocaleString("vi-VN") + "đ";
}

function renderCategory(categoryKey) {
    const key = noelCategories[categoryKey] ? categoryKey : "log";
    const category = noelCategories[key];
    document.querySelectorAll(".category-tab").forEach(button => {
        button.classList.toggle("active", button.dataset.category === key);
    });
    document.getElementById("category-title").textContent = currentLang === "vi" ? category.titleVi : category.titleEn;
    const grid = document.getElementById("product-grid");
    grid.innerHTML = category.products.map(product => `
        <article class="product-card">
            <img src="${product.image}" alt="${currentLang === "vi" ? product.nameVi : product.nameEn}">
            <div class="product-card-body">
                <div class="product-card-top">
                    <h3>${currentLang === "vi" ? product.nameVi : product.nameEn}</h3>
                    <span class="product-price">${formatPrice(product.price)}</span>
                </div>
                <p>${currentLang === "vi" ? product.descVi : product.descEn}</p>
                <button class="add-btn" type="button" data-product-id="${product.id}">
                    ${currentLang === "vi" ? "+ Thêm vào giỏ" : "+ Add to cart"}
                </button>
            </div>
        </article>
    `).join("");

    grid.querySelectorAll(".add-btn").forEach(button => {
        button.addEventListener("click", () => {
            const product = category.products.find(item => item.id === button.dataset.productId);
            if (!product) return;
            const cart = getCart();
            const existing = cart.find(item => item.id === product.id);
            if (existing) existing.quantity = (Number(existing.quantity) || 1) + 1;
            else cart.push({ ...product, quantity: 1 });
            localStorage.setItem(CART_KEY, JSON.stringify(cart));
            updateCartCount();
            button.textContent = currentLang === "vi" ? "Đã thêm vào giỏ ✓" : "Added to cart ✓";
            setTimeout(() => {
                button.textContent = currentLang === "vi" ? "+ Thêm vào giỏ" : "+ Add to cart";
            }, 1600);
        });
    });
}

document.querySelectorAll(".category-tab").forEach(button => {
    button.addEventListener("click", () => {
        const key = button.dataset.category;
        history.replaceState(null, "", `noel.html?category=${key}`);
        renderCategory(key);
    });
});

document.querySelectorAll(".lang-btn").forEach(button => {
    button.addEventListener("click", () => {
        currentLang = button.dataset.lang;
        localStorage.setItem("language", currentLang);
        document.documentElement.lang = currentLang;
        document.querySelectorAll(".lang-btn").forEach(langButton => {
            langButton.classList.toggle("active", langButton.dataset.lang === currentLang);
        });
        updatePageLanguage();
        const activeKey = new URLSearchParams(location.search).get("category") || "log";
        renderCategory(activeKey);
    });
});

const initialCategory = new URLSearchParams(location.search).get("category") || "log";
document.documentElement.lang = currentLang;
document.querySelectorAll(".lang-btn").forEach(button => {
    button.classList.toggle("active", button.dataset.lang === currentLang);
});
updatePageLanguage();
renderCategory(initialCategory);
updateCartCount();
