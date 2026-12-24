

const IMAGE_PATH = "../images/products/";

const products = [


    {
        id: 1,
        nameVi: "Bánh Pavlova",
        nameEn: "Pavlova Cake",
        price: 350000,
        weight: "100g",
        category: "cake",
        image: "pavlova.jpg"
    },
    {
        id: 2,
        nameVi: "Bánh Sacher Torte",
        nameEn: "Sacher Torte",
        price: 360000,
        weight: "115g",
        category: "cake",
        image: "sacher-torte.jpg"
    },
    {
        id: 3,
        nameVi: "Bánh Carrot",
        nameEn: "Carrot Cake",
        price: 350000,
        weight: "170g",
        category: "cake",
        image: "carrot-cake.jpg"
    },
    {
        id: 4,
        nameVi: "Bánh kem Sveta",
        nameEn: "Cake Sveta",
        price: 2880000,
        weight: "1300g",
        category: "cake",
        image: "cake-sveta.jpg"
    },
    {
        id: 5,
        nameVi: "Bánh kem dâu Vanilla",
        nameEn: "Strawberry Vanilla Cake",
        price: 450000,
        weight: "500g",
        category: "cake",
        image: "strawberry-vanilla-cake.jpg"
    },


    {
        id: 6,
        nameVi: "Bánh Nougat Tart",
        nameEn: "Nougat Tart",
        price: 350000,
        weight: "110g",
        category: "pastry",
        image: "nougat-tart.jpg"
    },
    {
        id: 7,
        nameVi: "Pistachio Paris-Brest",
        nameEn: "Pistachio Paris-Brest",
        price: 370000,
        weight: "100g",
        category: "pastry",
        image: "pistachio-paris-brest.jpg"
    },
    {
        id: 8,
        nameVi: "Bánh tart chanh",
        nameEn: "Lemon Tart",
        price: 360000,
        weight: "110g",
        category: "pastry",
        image: "lemon-tart.jpg"
    },
    {
        id: 9,
        nameVi: "Bánh Éclair cà phê",
        nameEn: "Coffee Éclair",
        price: 210000,
        weight: "70g",
        category: "pastry",
        image: "coffee-eclair.jpg"
    },
    {
        id: 10,
        nameVi: "Bánh lê Frangipane",
        nameEn: "Pear Frangipane",
        price: 1880000,
        weight: "1400g",
        category: "pastry",
        image: "pear-frangipane.jpg"
    },


    {
        id: 11,
        nameVi: "Macaron Vanilla",
        nameEn: "Vanilla Macaron",
        price: 150000,
        weight: "15g",
        category: "macaron",
        image: "vanilla-macaron.jpg"
    },
    {
        id: 12,
        nameVi: "Macaron việt quất",
        nameEn: "Blueberry Macaron",
        price: 390000,
        weight: "130g",
        category: "macaron",
        image: "blueberry-macaron.jpg"
    },
    {
        id: 13,
        nameVi: "Macaron hạt phỉ",
        nameEn: "Hazelnut Macaron",
        price: 150000,
        weight: "15g",
        category: "macaron",
        image: "hazelnut-macaron.jpg"
    },
    {
        id: 14,
        nameVi: "Macaron mâm xôi",
        nameEn: "Raspberry Macaron",
        price: 150000,
        weight: "15g",
        category: "macaron",
        image: "raspberry-macaron.jpg"
    },


    {
        id: 15,
        nameVi: "Bánh Pain au Chocolat",
        nameEn: "Pain au Chocolat",
        price: 170000,
        weight: "85g",
        category: "bread",
        image: "pain-au-chocolat.jpg"
    },
    {
        id: 16,
        nameVi: "Croissant hạnh nhân",
        nameEn: "Almond Croissant",
        price: 200000,
        weight: "130g",
        category: "bread",
        image: "almond-croissant.jpg"
    },


    {
        id: 17,
        nameVi: "Bánh quy bơ",
        nameEn: "Butter Cookies",
        price: 180000,
        weight: "150g",
        category: "cookie",
        image: "butter-cookies.jpg"
    },
    {
        id: 18,
        nameVi: "Bánh Madeleine",
        nameEn: "Madeleine",
        price: 120000,
        weight: "80g",
        category: "cookie",
        image: "madeleine.jpg"
    },


    {
        id: 19,
        nameVi: "Latte Vanilla",
        nameEn: "Vanilla Latte",
        price: 65000,
        weight: "250ml",
        category: "drink",
        image: "vanilla-latte.jpg"
    },
    {
        id: 20,
        nameVi: "Chocolate nóng",
        nameEn: "Hot Chocolate",
        price: 75000,
        weight: "250ml",
        category: "drink",
        image: "hot-chocolate.jpg"
    },


    {
        id: 21,
        nameVi: "Bánh mì Brioche",
        nameEn: "Brioche",
        price: 180000,
        weight: "120g",
        category: "bread",
        image: "brioche.jpg"
    },

    {
        id: 22,
        nameVi: "Bánh Canelé",
        nameEn: "Canelé de Bordeaux",
        price: 95000,
        weight: "60g",
        category: "pastry",
        image: "canele.jpg"
    },

    {
        id: 23,
        nameVi: "Bánh táo Pháp",
        nameEn: "Chausson aux Pommes",
        price: 120000,
        weight: "100g",
        category: "pastry",
        image: "chausson-aux-pommes.jpg"
    },

    {
        id: 24,
        nameVi: "Bánh hạnh nhân Financier",
        nameEn: "Almond Financier",
        price: 85000,
        weight: "50g",
        category: "cookie",
        image: "financier.jpg"
    },

    {
        id: 25,
        nameVi: "Mocha đá",
        nameEn: "Iced Mocha",
        price: 75000,
        weight: "250ml",
        category: "drink",
        image: "iced-mocha.jpg"
    }

];



let currentLang = localStorage.getItem("vanilleLang") || "vi";
let currentCategory = "all";
let currentSort = "default";
let searchKeyword = "";



const productList = document.getElementById("product-list");
const noProduct = document.getElementById("no-product");

const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-products");

const categoryButtons = document.querySelectorAll(".filter-btn");
const languageButtons = document.querySelectorAll(".lang-btn");



const translations = {

    vi: {
        search: "Tìm kiếm sản phẩm...",
        add: "Thêm vào giỏ",
        empty: "Không tìm thấy sản phẩm.",
        home: "Trang chủ",
        products: "Sản phẩm",
        about: "Giới thiệu",
        contact: "Liên hệ",
        cart: "Giỏ hàng",
        noelNav: "Noel 2026",
        storeInfo: "Thông tin cửa hàng",
        subtitle: "THE ART OF FRENCH PÂTISSERIE",
        title: "Bộ sưu tập bánh ngọt",
        description: "Khám phá thế giới bánh ngọt tinh tế của VANILLE.",
        all: "Tất cả",
        categories: {
            cake: "Bánh kem",
            pastry: "Bánh ngọt",
            macaron: "Macaron",
            bread: "Bánh mì",
            cookie: "Bánh quy",
            drink: "Đồ uống"
        },
        sort: [
            "Sắp xếp mặc định",
            "Giá thấp đến cao",
            "Giá cao đến thấp"
        ]
    },

    en: {
        search: "Search products...",
        add: "Add to cart",
        empty: "No products found.",
        home: "Home",
        products: "Products",
        about: "About",
        contact: "Contact",
        cart: "Shopping Cart",
        noelNav: "Christmas 2026",
        storeInfo: "Store information",
        subtitle: "THE ART OF FRENCH PÂTISSERIE",
        title: "Our Sweet Collection",
        description: "Discover the exquisite world of VANILLE pastries.",
        all: "All",
        categories: {
            cake: "Cake",
            pastry: "Pastry",
            macaron: "Macaron",
            bread: "Bread",
            cookie: "Cookie",
            drink: "Drink"
        },
        sort: [
            "Default sorting",
            "Price: Low to High",
            "Price: High to Low"
        ]
    }

};



function updateLanguage() {

    const t = translations[currentLang];

    searchInput.placeholder = t.search;

    categoryButtons.forEach(button => {

        const category = button.dataset.category;

        button.textContent = category === "all"
            ? t.all
            : t.categories[category];

    });

    sortSelect.options[0].textContent = t.sort[0];
    sortSelect.options[1].textContent = t.sort[1];
    sortSelect.options[2].textContent = t.sort[2];

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (t[key]) {
            element.textContent = t[key];
        }

    });

    languageButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.lang === currentLang
        );

    });

    displayProducts();

}



function filterProducts() {

    let result = [...products];

    if (searchKeyword.trim() !== "") {

        const keyword = searchKeyword
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d");

        result = result.filter(product => {

            const nameVi = product.nameVi
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/đ/g, "d");

            const nameEn = product.nameEn.toLowerCase();

            return nameVi.includes(keyword) ||
                   nameEn.includes(keyword);

        });

    }

    if (currentCategory !== "all") {

        result = result.filter(product =>
            product.category === currentCategory
        );

    }

    if (currentSort === "low") {

        result.sort((a, b) => a.price - b.price);

    }

    else if (currentSort === "high") {

        result.sort((a, b) => b.price - a.price);

    }

    return result;

}



function displayProducts() {

    if (!productList) return;

    productList.innerHTML = "";

    const result = filterProducts();

    const t = translations[currentLang];

    if (result.length === 0) {

        noProduct.hidden = false;
        noProduct.textContent = t.empty;

        return;

    }

    noProduct.hidden = true;

    result.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        const productName = currentLang === "vi"
            ? product.nameVi
            : product.nameEn;

        const buttonText = t.add;

        card.innerHTML = `

            <div class="product-top">

                <h3 class="product-name">
                    ${productName}
                </h3>

                <button class="add-btn">
                    ${buttonText}
                </button>

            </div>

            <img
                src="${IMAGE_PATH + product.image}"
                alt="${productName}"
                class="product-image"
                loading="lazy"
            >

            <div class="product-bottom">

                <span>
                    ${product.price.toLocaleString("vi-VN")}đ
                </span>

                <span>
                    ${product.weight}
                </span>

            </div>

        `;

        const image = card.querySelector(".product-image");

        image.addEventListener("error", () => {
            console.error("Không tìm thấy ảnh:", product.image);
        });

        const addButton = card.querySelector(".add-btn");

        addButton.addEventListener("click", function() {

            let cart = JSON.parse(
                localStorage.getItem("vanilleCart")
            ) || [];

            const existingProduct = cart.find(
                item => item.id === product.id
            );

            if (existingProduct) {

                existingProduct.quantity += 1;

            } else {

                cart.push({
                    id: product.id,
                    nameVi: product.nameVi,
                    nameEn: product.nameEn,
                    price: product.price,
                    image: product.image,
                    weight: product.weight,
                    quantity: 1
                });

            }

            localStorage.setItem(
                "vanilleCart",
                JSON.stringify(cart)
            );

            updateCartCount();
            openProductCartModal(product);


        });

        productList.appendChild(card);

    });

}



searchInput.addEventListener("input", function() {

    searchKeyword = this.value;

    displayProducts();

});



categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentCategory = this.dataset.category;

        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

        displayProducts();

    });

});



sortSelect.addEventListener("change", function() {

    currentSort = this.value;

    displayProducts();

});



languageButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentLang = this.dataset.lang;
        localStorage.setItem("language", currentLang);

        updateLanguage();

    });

});



function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (!cartCount) return;

    const cart = JSON.parse(
        localStorage.getItem("vanilleCart")
    ) || [];

    const total = cart.reduce(
        (sum, item) => sum + (Number(item.quantity) || 0),
        0
    );

    cartCount.textContent = total;

}

function openProductCartModal(product) {
    const lang = localStorage.getItem("language") || "vi";
    const existingModal = document.getElementById("cart-added-modal");
    if (existingModal) existingModal.remove();

    const imageSrc = /^https?:\/\//i.test(product.image)
        ? product.image
        : `../images/products/${product.image}`;

    const modal = document.createElement("div");
    modal.className = "cart-modal";
    modal.id = "cart-added-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
        <div class="cart-modal-dialog">
            <div class="cart-modal-header">
                <h2 class="cart-modal-heading">${lang === "en" ? "Your shopping cart" : "Giỏ hàng của bạn"}</h2>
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
    document.body.appendChild(modal);

    const totalElement = modal.querySelector(".cart-modal-total");
    const listElement = modal.querySelector(".cart-modal-list");
    const headingElement = modal.querySelector(".cart-modal-heading");

    function getCart() {
        try {
            return JSON.parse(localStorage.getItem("vanilleCart")) || [];
        } catch (error) {
            return [];
        }
    }

    function renderModal() {
        const cart = getCart();
        const total = cart.reduce(
            (sum, cartItem) => sum + (Number(cartItem.price) || 0) * (Number(cartItem.quantity) || 1),
            0
        );
        const itemCount = cart.reduce(
            (sum, cartItem) => sum + (Number(cartItem.quantity) || 1),
            0
        );
        headingElement.innerHTML = `${lang === "en" ? "Your shopping cart" : "Giỏ hàng của bạn"} <sup>${itemCount}</sup>`;
        totalElement.textContent = total.toLocaleString("vi-VN") + "đ";
        listElement.innerHTML = cart.map(cartItem => {
            const itemName = lang === "en"
                ? (cartItem.nameEn || cartItem.nameVi || cartItem.name)
                : (cartItem.nameVi || cartItem.nameEn || cartItem.name);
            const itemImage = /^https?:\/\//i.test(cartItem.image)
                ? cartItem.image
                : `../images/products/${cartItem.image}`;
            return `
                <div class="cart-modal-item" data-cart-id="${cartItem.id}">
                    <img class="cart-modal-image" src="${itemImage}" alt="${itemName}">
                    <div>
                        <strong class="cart-modal-item-name">${itemName}</strong>
                        <div class="cart-modal-item-actions">
                            <div class="cart-modal-quantity">
                                <button type="button" class="cart-modal-minus" aria-label="${lang === "en" ? "Decrease quantity" : "Giảm số lượng"}">−</button>
                                <span>${Number(cartItem.quantity) || 1}</span>
                                <button type="button" class="cart-modal-plus" aria-label="${lang === "en" ? "Increase quantity" : "Tăng số lượng"}">+</button>
                            </div>
                            <button type="button" class="cart-modal-remove">${lang === "en" ? "Remove" : "Xóa"}</button>
                        </div>
                    </div>
                    <strong class="cart-modal-current">${((Number(cartItem.price) || 0) * (Number(cartItem.quantity) || 1)).toLocaleString("vi-VN")}đ</strong>
                </div>
            `;
        }).join("");
    }

    function saveCart(cart) {
        localStorage.setItem("vanilleCart", JSON.stringify(cart));
        updateCartCount();
        renderModal();
    }

    modal.querySelector(".cart-modal-close").addEventListener("click", () => modal.remove());
    modal.addEventListener("click", event => {
        if (event.target === modal) modal.remove();
    });
    modal.querySelector(".cart-modal-list").addEventListener("click", event => {
        const row = event.target.closest(".cart-modal-item");
        if (!row) return;
        const cartId = row.dataset.cartId;
        const cart = getCart();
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

    requestAnimationFrame(() => modal.classList.add("show"));
    renderModal();
}



currentLang = localStorage.getItem("language") || "vi";

updateLanguage();
updateCartCount();

console.log("VANILLE: " + products.length + " products loaded.");
