const checkoutTranslations = {
vi: {
home:"Trang chủ",products:"Sản phẩm",about:"Giới thiệu",contact:"Liên hệ",noelNav:"Noel 2026",storeInfo:"Thông tin cửa hàng",continue:"← Tiếp tục mua hàng",cart:"Giỏ hàng",checkoutSubtitle:"VANILLE — FRENCH PÂTISSERIE",checkoutTitle:"THANH TOÁN",checkoutDescription:"Hoàn tất đơn hàng của bạn",deliveryTitle:"01. THÔNG TIN GIAO HÀNG",nameLabel:"Họ và tên",namePlaceholder:"Nhập họ và tên",phoneLabel:"Số điện thoại",phonePlaceholder:"Nhập số điện thoại",emailLabel:"Email",emailPlaceholder:"Nhập email",addressLabel:"Địa chỉ nhận hàng",addressPlaceholder:"Số nhà, đường, phường/xã...",noteLabel:"Ghi chú đơn hàng",notePlaceholder:"Ghi chú cho tiệm bánh...",paymentTitle:"02. PHƯƠNG THỨC THANH TOÁN",paymentCod:"Thanh toán khi nhận hàng (COD)",paymentBank:"Chuyển khoản ngân hàng",orderTitle:"03. ĐƠN HÀNG CỦA BẠN",voucherPlaceholder:"Nhập mã giảm giá...",applyVoucher:"Áp dụng",playVoucherGame:"🎁 Chơi game nhận Voucher giảm giá!",subtotalLabel:"Tạm tính",discountLabel:"Voucher",shippingLabel:"Phí vận chuyển",totalLabel:"TỔNG THANH TOÁN",confirmOrder:"XÁC NHẬN ĐẶT HÀNG →",cartEmpty:"Giỏ hàng đang trống.",invalidVoucher:"Mã giảm giá không hợp lệ.",orderSuccess:"Đặt hàng thành công!",voucherApplied:"Đã áp dụng mã giảm giá.",enterVoucher:"Vui lòng nhập mã giảm giá."
},
en: {
home:"Home",products:"Products",about:"About",contact:"Contact",noelNav:"Christmas 2026",storeInfo:"Store information",continue:"← Continue Shopping",cart:"Shopping Cart",checkoutSubtitle:"VANILLE — FRENCH PÂTISSERIE",checkoutTitle:"CHECKOUT",checkoutDescription:"Complete your order",deliveryTitle:"01. DELIVERY INFORMATION",nameLabel:"Full Name",namePlaceholder:"Enter your full name",phoneLabel:"Phone Number",phonePlaceholder:"Enter your phone number",emailLabel:"Email",emailPlaceholder:"Enter your email",addressLabel:"Delivery Address",addressPlaceholder:"Street, ward, district...",noteLabel:"Order Notes",notePlaceholder:"Notes for the bakery...",paymentTitle:"02. PAYMENT METHOD",paymentCod:"Cash on Delivery (COD)",paymentBank:"Bank Transfer",orderTitle:"03. YOUR ORDER",voucherPlaceholder:"Enter a discount code...",applyVoucher:"Apply",playVoucherGame:"🎁 Play the game to win a discount!",subtotalLabel:"Subtotal",discountLabel:"Discount",shippingLabel:"Shipping",totalLabel:"TOTAL",confirmOrder:"PLACE ORDER →",cartEmpty:"Your shopping cart is empty.",invalidVoucher:"Invalid discount code.",orderSuccess:"Order placed successfully!",voucherApplied:"Discount code applied.",enterVoucher:"Please enter a discount code."
}
};

const SHIPPING_FEE = 30000;
const cartKey = "vanilleCart";
let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
const form = document.getElementById("checkout-form");
const productsContainer = document.getElementById("checkout-products");
const cartCount = document.getElementById("cart-count");
const voucherInput = document.getElementById("voucher-code");
const voucherStatus = document.getElementById("voucher-status");
const gameModal = document.getElementById("game-modal");
const memoryGrid = document.getElementById("memory-grid");
const gameMessage = document.getElementById("game-message");
const gameScore = document.getElementById("game-score");
const gameMoves = document.getElementById("game-moves");
const gamePairs = document.getElementById("game-pairs");
const gameResult = document.getElementById("game-result");

let currentLanguage = localStorage.getItem("language") || localStorage.getItem("vanilleLang") || localStorage.getItem("vanille_lang") || "vi";
let discountAmount = 0;
let shippingFee = cart.length ? SHIPPING_FEE : 0;
let shippingDiscount = 0;
let appliedVoucher = "";
let voucherStatusKey = "";
let voucherStatusState = "";
let gameCards = [];
let firstCard = null;
let lockBoard = false;
let matchedPairs = 0;
let moves = 0;
let score = 0;
let gameFinished = false;

const memorySymbols = ["🍓","🍰","🧁","🍪","🥐","🍒","🍩","🍑"];

function getTranslation(key) {
    return checkoutTranslations[currentLanguage][key] || checkoutTranslations.vi[key] || key;
}

function formatMoney(amount) {
    return `${Math.round(amount).toLocaleString("vi-VN")}đ`;
}

function getCartQuantity(item) {
    return Math.max(1, Number(item.quantity) || 1);
}

function getSubtotal() {
    return cart.reduce((total,item) => total + (Number(item.price) || 0) * getCartQuantity(item),0);
}

function updateCartCount() {
    if (!cartCount) return;
    cartCount.textContent = cart.reduce((total,item) => total + getCartQuantity(item),0);
}

function renderCart() {
    if (!productsContainer) return;
    productsContainer.replaceChildren();
    if (cart.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = getTranslation("cartEmpty");
        productsContainer.appendChild(emptyMessage);
    } else {
        cart.forEach(item => {
            const row = document.createElement("div");
            const name = document.createElement("span");
            const amount = document.createElement("span");
            const nameKey = currentLanguage === "vi" ? "nameVi" : "nameEn";
            row.className = "checkout-product";
            name.textContent = item[nameKey] || item.nameVi || item.nameEn || "";
            amount.textContent = `${getCartQuantity(item)} × ${formatMoney(Number(item.price) || 0)}`;
            row.append(name,amount);
            productsContainer.appendChild(row);
        });
    }
    updateCartCount();
    updateTotals();
}

function updateTotals() {
    const subtotal = getSubtotal();
    const total = Math.max(0,subtotal + shippingFee - discountAmount);
    document.getElementById("subtotal").textContent = formatMoney(subtotal);
    const totalDiscount = discountAmount + shippingDiscount;
    document.getElementById("discount").textContent = totalDiscount > 0 ? `-${formatMoney(totalDiscount)}` : formatMoney(0);
    document.getElementById("shipping").textContent = shippingFee === 0 ? (currentLanguage === "vi" ? "Miễn phí" : "Free") : formatMoney(shippingFee);
    document.getElementById("total").textContent = formatMoney(total);
    if (typeof updateBankQr === "function") updateBankQr();
}

function updateLanguage(language) {
    currentLanguage = checkoutTranslations[language] ? language : "vi";
    document.documentElement.lang = currentLanguage;
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const text = getTranslation(element.dataset.i18n);
        if (text !== undefined) element.textContent = text;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const text = getTranslation(element.dataset.i18nPlaceholder);
        if (text !== undefined) element.placeholder = text;
    });
    document.querySelectorAll(".lang-btn").forEach(button => {
        button.classList.toggle("active",button.dataset.lang === currentLanguage);
    });
    localStorage.setItem("language",currentLanguage);
    localStorage.setItem("vanilleLang",currentLanguage);
    renderVoucherStatus();
    renderCart();
}

function renderVoucherStatus() {
    if (!voucherStatus) return;
    voucherStatus.textContent = voucherStatusKey ? getTranslation(voucherStatusKey) : "";
    voucherStatus.dataset.state = voucherStatusState;
}

function showVoucherStatus(key,state) {
    voucherStatusKey = key;
    voucherStatusState = state;
    renderVoucherStatus();
}

function applyVoucher(code) {
    const normalizedCode = code.trim().toUpperCase();
    if (!normalizedCode) {
        showVoucherStatus("enterVoucher","error");
        return false;
    }
    const subtotal = getSubtotal();
    let nextDiscount = 0;
    let nextShippingFee = SHIPPING_FEE;
    let nextShippingDiscount = 0;
    if (normalizedCode === "VANILLE10") {
        nextDiscount = subtotal * 0.10;
    } else if (normalizedCode === "VANILLE15") {
        nextDiscount = subtotal * 0.15;
    } else if (normalizedCode === "SWEET20") {
        nextDiscount = Math.min(20000,subtotal);
    } else if (normalizedCode === "FREESHIP") {
        nextShippingFee = 0;
        nextShippingDiscount = cart.length ? SHIPPING_FEE : 0;
    } else {
        showVoucherStatus("invalidVoucher","error");
        return false;
    }
    discountAmount = nextDiscount;
    shippingFee = nextShippingFee;
    shippingDiscount = nextShippingDiscount;
    appliedVoucher = normalizedCode;
    updateTotals();
    showVoucherStatus("voucherApplied","success");
    return true;
}

document.querySelectorAll(".lang-btn").forEach(button => {
    button.addEventListener("click",() => updateLanguage(button.dataset.lang));
});

function handleVoucherApply() {
    applyVoucher(voucherInput.value);
}

document.getElementById("apply-voucher").addEventListener("click",handleVoucherApply);
voucherInput.addEventListener("keydown",event => {
    if (event.key === "Enter") {
        event.preventDefault();
        handleVoucherApply();
    }
});


function startMemoryGame() {
    const pairedSymbols = [...memorySymbols,...memorySymbols];
    gameCards = pairedSymbols.map((symbol,index) => ({id:index,symbol})).sort(() => Math.random() - 0.5);
    firstCard = null;
    lockBoard = false;
    matchedPairs = 0;
    moves = 0;
    score = 0;
    gameFinished = false;
    gameScore.textContent = "0";
    gameMoves.textContent = "0";
    gamePairs.textContent = "0/8";
    gameMessage.textContent = currentLanguage === "vi" ? "Chọn hai thẻ để tìm cặp hình giống nhau! 💗" : "Find two matching cards! 💗";
    gameResult.classList.add("hidden");
    memoryGrid.classList.remove("hidden");
    memoryGrid.replaceChildren();
    gameCards.forEach((card,index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "memory-card";
        button.textContent = "🎁";
        button.dataset.index = index;
        button.setAttribute("aria-label","Mystery gift card");
        button.addEventListener("click",() => flipMemoryCard(button,card));
        memoryGrid.appendChild(button);
    });
}

function flipMemoryCard(button,card) {
    if (lockBoard || gameFinished || button.classList.contains("is-flipped") || button.classList.contains("is-matched")) return;
    button.textContent = card.symbol;
    button.classList.add("is-flipped");
    if (!firstCard) {
        firstCard = {button,symbol:card.symbol};
        return;
    }
    moves++;
    gameMoves.textContent = moves;
    const secondCard = {button,symbol:card.symbol};
    lockBoard = true;
    if (firstCard.symbol === secondCard.symbol) {
        firstCard.button.classList.add("is-matched");
        secondCard.button.classList.add("is-matched");
        firstCard.button.disabled = true;
        secondCard.button.disabled = true;
        matchedPairs++;
        score += 60;
        gameScore.textContent = score;
        gamePairs.textContent = `${matchedPairs}/8`;
        gameMessage.textContent = currentLanguage === "vi" ? "Tuyệt vời! Bạn tìm đúng một cặp rồi! 💗" : "Wonderful! You found a matching pair! 💗";
        firstCard = null;
        lockBoard = false;
        if (matchedPairs === 8) setTimeout(finishMemoryGame,600);
    } else {
        gameMessage.textContent = currentLanguage === "vi" ? "Chưa đúng rồi! Thử lại nhé 🍓" : "Not a match! Try again 🍓";
        const previousCard = firstCard;
        firstCard = null;
        setTimeout(() => {
            previousCard.button.textContent = "🎁";
            secondCard.button.textContent = "🎁";
            previousCard.button.classList.remove("is-flipped");
            secondCard.button.classList.remove("is-flipped");
            lockBoard = false;
        },900);
    }
}

function finishMemoryGame() {
    gameFinished = true;
    const rewards = ["VANILLE10","VANILLE15","FREESHIP"];
    const wonCode = rewards[Math.floor(Math.random() * rewards.length)];
    localStorage.setItem("vanille_won_code",wonCode);
    localStorage.setItem("vanille_played_game","true");
    memoryGrid.classList.add("hidden");
    gameMessage.textContent = currentLanguage === "vi" ? "Bạn đã hoàn thành thử thách! Thật tuyệt vời! 🎉" : "You completed the challenge! Congratulations! 🎉";
    document.getElementById("won-code").textContent = wonCode;
    gameResult.classList.remove("hidden");
}

document.getElementById("open-game-btn").addEventListener("click",() => {
    startMemoryGame();
    gameModal.classList.add("active");
    gameModal.setAttribute("aria-hidden","false");
});

function closeMemoryGame() {
    gameModal.classList.remove("active");
    gameModal.setAttribute("aria-hidden","true");
}

document.getElementById("close-game").addEventListener("click",closeMemoryGame);

gameModal.addEventListener("click",event => {
    if (event.target === gameModal) closeMemoryGame();
});

document.getElementById("use-voucher-btn").addEventListener("click",() => {
    const wonCode = localStorage.getItem("vanille_won_code");
    if (!wonCode) return;
    voucherInput.value = wonCode;
    closeMemoryGame();
    applyVoucher(wonCode);
});


form.addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) {
        const thankyouOrderId = document.getElementById("thankyou-order-id");
        if (thankyouOrderId) {
            thankyouOrderId.textContent = "#DEMO" + String(Date.now()).slice(-6);
        }
        openThankyouModal();
        return;
    }

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const orders = JSON.parse(localStorage.getItem("vanilleOrders")) || [];
    const paymentInput = form.querySelector('input[name="payment"]:checked');
    if (!paymentInput) return;

    const order = {
        id: Date.now(),
        customer: Object.fromEntries(formData.entries()),
        payment: paymentInput.value,
        items: [...cart],
        subtotal: getSubtotal(),
        discount: discountAmount + shippingDiscount,
        shippingDiscount,
        shipping: shippingFee,
        total: Math.max(0, getSubtotal() + shippingFee - discountAmount),
        voucher: appliedVoucher,
        createdAt: new Date().toISOString()
    };

    try {
        orders.push(order);
        localStorage.setItem("vanilleOrders", JSON.stringify(orders));
        localStorage.setItem("vanilleLastOrder", JSON.stringify(order));
        localStorage.removeItem(cartKey);
        cart = [];
        renderCart();

        document.getElementById("checkout-status").textContent = getTranslation("orderSuccess");

        const thankyouOrderId = document.getElementById("thankyou-order-id");
        if (thankyouOrderId) thankyouOrderId.textContent = "#" + String(order.id).slice(-8);

        openThankyouModal();
    } catch (error) {
        document.getElementById("checkout-status").textContent =
            "Không thể lưu đơn hàng. Vui lòng kiểm tra bộ nhớ trình duyệt và thử lại.";
        console.error("Order saving error:", error);
    }
});


const paymentInputs = document.querySelectorAll('input[name="payment"]');
const bankQrPanel = document.getElementById("bank-qr-panel");
const bankQrImage = document.getElementById("bank-qr-image");
const bankQrAmount = document.getElementById("bank-qr-amount");

function updateBankQr() {
    if (!bankQrPanel || !bankQrImage || !bankQrAmount) return;

    const selectedPayment = document.querySelector('input[name="payment"]:checked');
    const showQr = selectedPayment && selectedPayment.value === "bank";
    bankQrPanel.hidden = !showQr;
    bankQrPanel.style.display = showQr ? "flex" : "none";

    if (!showQr) return;

    const total = Math.max(0, getSubtotal() + shippingFee - discountAmount);
    bankQrAmount.textContent = `Số tiền: ${formatMoney(total)}`;

    const qrContent =
        `VANILLE | Thanh toan | ${formatMoney(total)} | lien he 0937361092`;
    bankQrImage.src =
        `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data=${encodeURIComponent(qrContent)}`;
}

paymentInputs.forEach(input => {
    input.addEventListener("change", updateBankQr);
});


const thankyouModal = document.getElementById("thankyou-modal");
const closeThankyouButton = document.getElementById("close-thankyou");
const stayButton = document.getElementById("thankyou-stay-btn");

function openThankyouModal() {
    if (!thankyouModal) return;
    thankyouModal.classList.add("active");
    thankyouModal.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
}

function closeThankyouModal() {
    if (!thankyouModal) return;
    thankyouModal.classList.remove("active");
    thankyouModal.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
}

if (closeThankyouButton) {
    closeThankyouButton.addEventListener("click", closeThankyouModal);
}

if (stayButton) {
    stayButton.addEventListener("click", closeThankyouModal);
}

if (thankyouModal) {
    thankyouModal.addEventListener("click", event => {
        if (event.target === thankyouModal) closeThankyouModal();
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeThankyouModal();
        closeMemoryGame();
    }
});

updateLanguage(currentLanguage);