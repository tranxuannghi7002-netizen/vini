const productGroups = [
    {
        key: "log",
        titleVi: "BÁNH KHÚC CÂY GIÁNG SINH",
        titleEn: "CHRISTMAS YULE LOG",
        kickerVi: "✦ SUNG TÚC MÙA LỄ HỘI ✦  BỘ SƯU TẬP 4 MẪU",
        kickerEn: "✦ FESTIVE SEASON ✦  COLLECTION OF 4",
        descVi: "Bộ sưu tập khúc cây Noel gồm chocolate quả mọng, hạt dẻ phủ kem trắng, chanh cam và red velvet kem quả mọng.",
        descEn: "A festive Yule log collection with chocolate and berries, snowy white chocolate and hazelnut, lemon-orange, and red velvet with berries.",
        products: [
            { nameVi: "Khúc Cây Chocolate Quả Mọng", nameEn: "Chocolate Berry Christmas Yule Log", price: 0, inStock: false, size: "Size 24 cm", image: "../images/products/yule-log-chocolate-berry.png", featured: false },
            { nameVi: "Khúc Cây Hạt Dẻ Tuyết", nameEn: "Snowy Hazelnut Yule Log", price: 650000, size: "Size 24 cm", image: "../images/products/yule-log-white-chocolate-mushroom.png", featured: true },
            { nameVi: "Khúc Cây Chanh Cam", nameEn: "Lemon & Orange Yule Log", price: 0, inStock: false, size: "Size 24 cm", image: "../images/products/yule-log-lemon-orange.png", featured: false },
            { nameVi: "Khúc Cây Red Velvet Quả Mọng", nameEn: "Red Velvet Berry Yule Log", price: 650000, size: "Size 24 cm", image: "../images/products/yule-log-red-velvet-berry.png", featured: true }
        ]
    },
    {
        key: "gift",
        titleVi: "HỘP QUÀ TẶNG BẤT NGỜ",
        titleEn: "SURPRISE GIFT BOX",
        kickerVi: "2 TẦNG BẤT NGỜ ✦ TEDDY BEAR &amp; BÁNH HỘP",
        kickerEn: "SURPRISE GIFT BOX ✦ TEDDY BEAR &amp; PÂTISSERIE",
        descVi: "Gift set bao gồm: Hộp thiếc bánh Âu, Gấu Teddy xinh xắn, Bộ hộp quà bí mật 2in1 và túi quà xách.",
        descEn: "A gift set with European pastries, a teddy bear and surprise gift boxes.",
        products: [
            { nameVi: "Christmas Mystery Box - Set Gấu & Dubai Dream Cake", nameEn: "Christmas Mystery Box - Teddy & Dubai Dream Cake", price: 660000, size: "Bán lẻ", image: "../images/products/gift-box-noel-2026.png", imageHover: "../images/products/gift-dream-cake.png", featured: true },
            { nameVi: "Christmas Mystery Box - Set Gấu & Tiramisu Chocolate", nameEn: "Christmas Mystery Box - Teddy & Chocolate Tiramisu", price: 660000, size: "Bán lẻ", image: "../images/products/gift-box-noel-2026.png", imageHover: "../images/products/gift-tiramisu-chocolate.png", featured: true },
            { nameVi: "Christmas Mystery Box - Set Gấu & Tiramisu Mixed Berry", nameEn: "Christmas Mystery Box - Teddy & Mixed Berry Tiramisu", price: 690000, size: "Bán lẻ", image: "../images/products/gift-box-noel-2026.png", imageHover: "../images/products/gift-tiramisu-mixed-berry.png", featured: true },
            { nameVi: "Christmas Mystery Box - Set Gấu & Tiramisu Nhãn", nameEn: "Christmas Mystery Box - Teddy & Longan Tiramisu", price: 670000, size: "Bán lẻ", image: "../images/products/gift-box-noel-2026.png", imageHover: "../images/products/gift-tiramisu-longan.png", featured: true }
        ]
    },
    {
        key: "tea",
        titleVi: "TEA BREAK - BOX TIỆN LỢI",
        titleEn: "TEA BREAK - PARTY BOX",
        kickerVi: "✦ KÉO KHAY LÀ MỞ TIỆC ✦ 10 VỊ BÁNH MẶN - NGỌT",
        kickerEn: "✦ PARTY BOX ✦ SAVOURY &amp; SWEET",
        descVi: "Set 6 khay kèm: 45 bánh mặn - ngọt, Bánh kem Dubai Dream Cake 12cm hoặc Bánh hộp thiếc Tiramisu Mixed Berry 450g.",
        descEn: "A party set with 45 savoury and sweet pastries and festive cakes.",
        products: [
            { nameVi: "Tea Break - 6 khay", nameEn: "Tea Break - 6 trays", price: 1499000, size: "Bán lẻ", image: "../images/products/tea-break-6-trays.png", featured: true },
            { nameVi: "Tea Break - 3 khay", nameEn: "Tea Break - 3 trays", price: 778000, oldPrice: 972000, size: "Bán lẻ", image: "../images/products/tea-break-3-trays.png", featured: true, sale: "-19%" },
            { nameVi: "Tea Break - Hộp tròn", nameEn: "Tea Break - Round box", price: 0, inStock: false, size: "", image: "../images/products/tea-break-round-box.png", featured: false },
            { nameVi: "Tea Break - Hộp sang trọng", nameEn: "Tea Break - Gift box", price: 0, inStock: false, size: "", image: "../images/products/tea-break-luxury-box.png", featured: false }
        ]
    },
    {
        key: "giftset",
        titleVi: "GIFTSET BÁNH QUY SIÊU HẠT",
        titleEn: "COOKIE GIFT SET",
        kickerVi: "VANILLE NOEL 2026 ✦ HỘP QUÀ BÁNH QUY",
        kickerEn: "VANILLE CHRISTMAS 2026 ✦ COOKIE GIFT BOX",
        descVi: "Bánh quy bơ giòn, cookie chocolate chip và hộp quà bánh quy tuyển chọn, được đóng gói chỉn chu cho mùa lễ hội.",
        descEn: "Buttery cookies, chocolate chip favourites and an assorted cookie gift box, thoughtfully presented for the festive season.",
        products: [
            { nameVi: "Hộp Bánh Quy Bơ Ánh Vàng", nameEn: "Golden Butter Cookie Gift Box", price: 250000, size: "Bán lẻ", image: "../images/products/cookie-box-butter-gold.png", featured: true },
            { nameVi: "Hộp Đôi Cookie Chocolate Chip", nameEn: "Double Chocolate Chip Cookie Box", price: 275000, size: "Bán lẻ", image: "../images/products/cookie-box-chocolate-chip.png", featured: true },
            { nameVi: "Giftset Bánh Quy Thủ Công 8 Vị", nameEn: "Eight-Variety Artisan Cookie Gift Set", price: 0, inStock: false, size: "Hộp quà tuyển chọn", image: "../images/products/cookie-giftset-assorted.png", featuredWide: true }
        ]
    },
    {
        key: "panettone",
        titleVi: "PANETTONE XMAS 2026",
        titleEn: "PANETTONE CHRISTMAS 2026",
        kickerVi: "FRIENDSHIP CHRISTMAS COLLECTION 2026 ✦ SÀI GÒN REVEILLON ✦",
        kickerEn: "FRIENDSHIP CHRISTMAS COLLECTION 2026 ✦ SAIGON REVEILLON ✦",
        descVi: "Bộ sưu tập Panettone Noel gồm phiên bản phủ kem trắng điểm quả mọng, bánh chocolate hạt giòn và hộp 4 vị mini trang trí trái cây sấy, các loại hạt.",
        descEn: "A festive Panettone collection featuring white glaze and berries, crunchy chocolate and nuts, plus a four-flavour mini gift set with dried fruit.",
        products: [
            { nameVi: "Panettone Kem Trắng & Quả Mọng", nameEn: "White Glaze & Berry Panettone", price: 215000, size: "Bán lẻ", image: "../images/products/panettone-white-glaze-berries.png", featured: true },
            { nameVi: "Panettone Chocolate Hạt Giòn", nameEn: "Crunchy Chocolate Nut Panettone", price: 210000, size: "Bán lẻ", image: "../images/products/panettone-chocolate-hazelnut.png", featured: true },
            { nameVi: "Hộp Quà 4 Vị Panettone Mini", nameEn: "Four-Flavour Mini Panettone Gift Set", price: 149000, size: "50g/bánh • 200g/hộp", image: "../images/products/panettone-mini-assorted-4.png", featured: true, featuredWide: true }
        ]
    },
    {
        key: "cookies",
        titleVi: "SIGNATURE BOX CAKE",
        titleEn: "SIGNATURE BOX CAKE",
        kickerVi: "VANILLE NOEL 2026 ✦ HỘP QUÀ BÁNH NGỌT",
        kickerEn: "VANILLE CHRISTMAS 2026 ✦ FESTIVE SWEET BOXES",
        descVi: "Từ hộp bánh quy gừng tạo hình, giftset tart và cookie, bánh kem mini Noel đến bộ kit tự trang trí — những món quà ngọt ngào cho mùa lễ hội.",
        descEn: "From decorated gingerbread and tart-cookie gift boxes to mini Christmas cakes and a DIY cookie kit, find a handmade sweet gift for the festive season.",
        products: [
            { nameVi: "Hộp Bánh Quy Gừng Noel Tạo Hình", nameEn: "Decorated Gingerbread Christmas Cookie Box", price: 245000, oldPrice: 305000, size: "Hộp quà bánh quy Noel", image: "../images/products/cookie-noel-gingerbread-gift-box.png", featured: true, sale: "-19%" },
            { nameVi: "Hộp Quà Bánh Tart & Cookie Noel", nameEn: "Christmas Tart & Cookie Gift Box", price: 245000, oldPrice: 305000, size: "Tart & cookie nhiều vị", image: "../images/products/noel-tarts-cookies-gift-box.png", featured: true, sale: "-19%" },
            { nameVi: "Hộp Bánh Kem Mini Noel 4 Chiếc", nameEn: "Four-Piece Mini Christmas Cake Box", price: 235000, oldPrice: 295000, size: "Hộp 4 bánh mini", image: "../images/products/mini-noel-cake-assortment.png", featured: true, sale: "-20%" },
            { nameVi: "Bộ Kit Trang Trí Bánh Quy Noel", nameEn: "DIY Christmas Cookie Decorating Kit", price: 259000, oldPrice: 325000, size: "Bộ kit tự trang trí", image: "../images/products/diy-noel-cookie-kit.png", featured: true, sale: "-20%" }
        ]
    }
];

let currentLang = localStorage.getItem("language") || "vi";

function formatPrice(price) {
    return Number(price).toLocaleString("vi-VN") + "đ";
}

function placeholderSvg() {
    return `<svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
        <rect x="62" y="76" width="56" height="56" rx="4" stroke="currentColor" stroke-width="3"/>
        <path d="M75 76V62c0-14 30-14 30 0v14M62 96h56M90 96v36M82 112h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
}

function updateCartCount() {
    const count = document.getElementById("cart-count");
    if (!count) return;
    const cart = JSON.parse(localStorage.getItem("vanilleCart") || "[]");
    count.textContent = cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
}

function isProductAvailable(product) {
    return product.inStock !== false && Number(product.price) > 0;
}

function addToCart(product, productId) {
    if (!isProductAvailable(product)) return;

    const cart = JSON.parse(localStorage.getItem("vanilleCart") || "[]");
    const existing = cart.find(item => item.id === productId);
    if (existing) existing.quantity = (Number(existing.quantity) || 1) + 1;
    else cart.push({ id: productId, nameVi: product.nameVi, nameEn: product.nameEn, price: product.price, image: product.image, quantity: 1 });
    localStorage.setItem("vanilleCart", JSON.stringify(cart));
    updateCartCount();
    openNoelCartModal();
}

function resolveCartImage(image) {
    if (!image || /^(https?:|data:|blob:|file:)/i.test(image)) return image || "";
    if (image.startsWith("../")) return image;
    if (image.startsWith("/images/")) return `..${image}`;
    if (image.startsWith("images/")) return `../${image}`;
    return `../images/products/${image}`;
}

function openNoelCartModal() {
    const lang = currentLang;
    const modal = document.createElement("div");
    modal.className = "cart-modal";
    modal.id = "cart-added-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
        <div class="cart-modal-dialog">
            <div class="cart-modal-header">
                <h2 class="cart-modal-heading"></h2>
                <button class="cart-modal-close" type="button" aria-label="${lang === "en" ? "Close" : "Đóng"}">×</button>
            </div>
            <div class="cart-modal-body">
                <div class="cart-modal-list"></div>
            </div>
            <div class="cart-modal-footer">
                <div class="cart-modal-row">
                    <span>${lang === "en" ? "Subtotal" : "Tạm tính"}</span>
                    <strong class="cart-modal-total">0đ</strong>
                </div>
                <a class="cart-modal-view" href="cart.html">${lang === "en" ? "View cart" : "Xem giỏ hàng"}</a>
            </div>
        </div>
    `;

    document.getElementById("cart-added-modal")?.remove();
    document.body.appendChild(modal);

    const heading = modal.querySelector(".cart-modal-heading");
    const list = modal.querySelector(".cart-modal-list");
    const total = modal.querySelector(".cart-modal-total");

    function renderCart() {
        const cart = JSON.parse(localStorage.getItem("vanilleCart") || "[]");
        const itemCount = cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
        const subtotal = cart.reduce(
            (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1),
            0
        );
        heading.innerHTML = `${lang === "en" ? "Your shopping cart" : "Giỏ hàng của bạn"} <sup>${itemCount}</sup>`;
        total.textContent = formatPrice(subtotal);
        list.innerHTML = cart.map(item => {
            const name = lang === "en"
                ? (item.nameEn || item.nameVi || item.name)
                : (item.nameVi || item.nameEn || item.name);
            return `
                <div class="cart-modal-item" data-cart-id="${item.id}">
                    <img class="cart-modal-image" src="${resolveCartImage(item.image)}" alt="${name}">
                    <div>
                        <strong class="cart-modal-item-name">${name}</strong>
                        <div class="cart-modal-item-actions">
                            <div class="cart-modal-quantity">
                                <button type="button" class="cart-modal-minus" aria-label="${lang === "en" ? "Decrease quantity" : "Giảm số lượng"}">−</button>
                                <span>${Number(item.quantity) || 1}</span>
                                <button type="button" class="cart-modal-plus" aria-label="${lang === "en" ? "Increase quantity" : "Tăng số lượng"}">+</button>
                            </div>
                            <button type="button" class="cart-modal-remove">${lang === "en" ? "Remove" : "Xóa"}</button>
                        </div>
                    </div>
                    <strong class="cart-modal-current">${formatPrice((Number(item.price) || 0) * (Number(item.quantity) || 1))}</strong>
                </div>
            `;
        }).join("");
    }

    function saveCart(cart) {
        localStorage.setItem("vanilleCart", JSON.stringify(cart));
        updateCartCount();
        renderCart();
    }

    modal.querySelector(".cart-modal-close").addEventListener("click", () => modal.remove());
    modal.addEventListener("click", event => {
        if (event.target === modal) modal.remove();
    });
    list.addEventListener("click", event => {
        const row = event.target.closest(".cart-modal-item");
        if (!row) return;

        const cartId = row.dataset.cartId;
        const cart = JSON.parse(localStorage.getItem("vanilleCart") || "[]");
        const item = cart.find(cartItem => String(cartItem.id) === String(cartId));
        if (!item) return;

        if (event.target.closest(".cart-modal-minus")) {
            item.quantity = Math.max(1, (Number(item.quantity) || 1) - 1);
            saveCart(cart);
        } else if (event.target.closest(".cart-modal-plus")) {
            item.quantity = (Number(item.quantity) || 1) + 1;
            saveCart(cart);
        } else if (event.target.closest(".cart-modal-remove")) {
            saveCart(cart.filter(cartItem => String(cartItem.id) !== String(cartId)));
        }
    });

    renderCart();
    requestAnimationFrame(() => modal.classList.add("show"));
}

function updatePageLanguage() {
    const navLabels = currentLang === "en"
        ? ["Home", "Products", "Christmas 2026", "About", "Store information", "Contact"]
        : ["Trang chủ", "Sản phẩm", "Noel 2026", "Giới thiệu", "Thông tin cửa hàng", "Liên hệ"];
    document.querySelectorAll(".desktop-nav a").forEach((item, index) => {
        item.textContent = navLabels[index];
    });
    document.querySelector(".cart-pill span").textContent =
        currentLang === "en" ? "Shopping cart" : "Giỏ hàng";
}

function render() {
    const container = document.getElementById("noel-sections");
    container.innerHTML = productGroups.map(group => `
        <section class="noel-section" id="${group.key}">
            <header class="noel-heading">
                <h2>${currentLang === "en" ? group.titleEn : group.titleVi}</h2>
                <p class="noel-kicker">${currentLang === "en" ? group.kickerEn : group.kickerVi}</p>
                <div class="gold-line"></div>
            </header>
            <p class="noel-description">${currentLang === "en" ? group.descEn : group.descVi}</p>
            <div class="noel-grid">
                ${group.products.map(product => `
                    <article class="noel-card ${product.featured ? "featured" : ""} ${product.featuredWide ? "featured-wide" : ""} ${isProductAvailable(product) ? "" : "sold-out"}">
                        <div class="noel-card-media">
                            ${product.sale ? `<span class="noel-sale">${product.sale}</span>` : ""}
                            ${product.image
                                ? `<img src="${product.image}" alt="${currentLang === "en" ? product.nameEn : product.nameVi}">`
                                : `<div class="noel-card-placeholder">${placeholderSvg()}</div>`}
                            ${isProductAvailable(product) ? "" : `<span class="noel-stock-badge">${currentLang === "en" ? "Sold out" : "Hết hàng"}</span>`}
                            ${(group.key === "gift" || group.key === "giftset") && isProductAvailable(product)
                                ? `<button class="add-btn" type="button">${currentLang === "en" ? "Add to cart" : "Thêm vào giỏ"}</button>`
                                : ""}
                        </div>
                        <h3>${currentLang === "en" ? product.nameEn : product.nameVi}</h3>
                        <div class="noel-price">${isProductAvailable(product) ? formatPrice(product.price) : (currentLang === "en" ? "Sold out" : "Hết hàng")}</div>
                        ${product.oldPrice ? `<div class="noel-size"><s>${formatPrice(product.oldPrice)}</s></div>` : `<div class="noel-size">${product.size}</div>`}
                        ${group.key !== "gift" && group.key !== "giftset"
                            ? `<button class="add-btn" type="button" ${isProductAvailable(product) ? "" : "disabled"}>${isProductAvailable(product) ? (currentLang === "en" ? "Add to cart" : "Thêm vào giỏ") : (currentLang === "en" ? "Sold out" : "Hết hàng")}</button>`
                            : ""}
                    </article>
                `).join("")}
            </div>
        </section>
    `).join("");

    container.querySelectorAll(".noel-section").forEach((section, groupIndex) => {
        section.querySelectorAll(".noel-card").forEach((card, productIndex) => {
            const group = productGroups[groupIndex];
            const product = group?.products[productIndex];
            if (!product || !isProductAvailable(product)) return;

            const productId = `noel-${group.key}-${productIndex + 1}`;
            card.querySelector(".add-btn").addEventListener("click", () => {
                addToCart(product, productId);
            });

            const image = card.querySelector(".noel-card-media img");
            if (group.key === "gift" && product.imageHover && image) {
                const media = card.querySelector(".noel-card-media");
                media.addEventListener("mouseenter", () => { image.src = product.imageHover; });
                media.addEventListener("mouseleave", () => { image.src = product.image; });
                card.addEventListener("focusin", () => { image.src = product.imageHover; });
                card.addEventListener("focusout", event => {
                    if (!card.contains(event.relatedTarget)) image.src = product.image;
                });
            }
        });
    });

    const targetId = window.location.hash.slice(1);
    if (targetId) {
        window.setTimeout(() => {
            const target = document.getElementById(targetId);
            if (target) target.scrollIntoView({ block: "start" });
        }, 0);
    }
}

document.querySelectorAll(".lang-btn").forEach(button => {
    button.addEventListener("click", () => {
        currentLang = button.dataset.lang;
        localStorage.setItem("language", currentLang);
        document.querySelectorAll(".lang-btn").forEach(item => item.classList.toggle("active", item.dataset.lang === currentLang));
        document.documentElement.lang = currentLang;
        updatePageLanguage();
        render();
    });
});

document.documentElement.lang = currentLang;
document.querySelectorAll(".lang-btn").forEach(button => button.classList.toggle("active", button.dataset.lang === currentLang));
updatePageLanguage();
render();
updateCartCount();
