const footerTranslations = {
    vi: {
        brandLine: "PARIS • SÀI GÒN",
        contactHeading: "Thông tin liên hệ",
        addressLabel: "Địa chỉ",
        addressValue: "123 Đồng Khởi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
        phoneYen: "Ngọc Yến: 0937 361 092",
        phoneNghi: "Xuân Nghi: 0365 899 814",
        linksHeading: "Thông tin",
        home: "Trang chủ",
        products: "Sản phẩm",
        store: "Thông tin cửa hàng",
        contact: "Liên hệ",
        noteHeading: "Thông tin website",
        referenceNote: "Website tham khảo Friendshipcakes, không phải website chính thức của VANILLE.",
        mascotCaption: "Cảm ơn bạn đã ghé thăm!",
        copyright: "© 2026 Trần Thị Ngọc Yến & Trần Xuân Nghi",
        disclaimer: "Website chỉ mang tính tham khảo, không nhằm mục đích kinh doanh hay thu lợi nhuận. Nội dung và hình ảnh chỉ mang tính minh họa."
    },
    en: {
        brandLine: "PARIS • SAIGON",
        contactHeading: "Contact information",
        addressLabel: "Address",
        addressValue: "123 Dong Khoi Street, Ben Nghe Ward, District 1, Ho Chi Minh City",
        phoneYen: "Ngoc Yen: 0937 361 092",
        phoneNghi: "Xuan Nghi: 0365 899 814",
        linksHeading: "Information",
        home: "Home",
        products: "Products",
        store: "Store information",
        contact: "Contact",
        noteHeading: "About this website",
        referenceNote: "Friendshipcakes reference website; it is not VANILLE's official website.",
        mascotCaption: "Thanks for visiting!",
        copyright: "© 2026 Trần Thị Ngọc Yến & Trần Xuân Nghi",
        disclaimer: "For reference only; not intended for commercial use or profit. Content and images are illustrative."
    }
};

function updateVanilleFooterLanguage(language) {
    const translations = footerTranslations[language] || footerTranslations.vi;
    document.querySelectorAll("[data-footer-key]").forEach(element => {
        const translation = translations[element.dataset.footerKey];
        if (translation) element.textContent = translation;
    });
}

const initialFooterLanguage =
    localStorage.getItem("language") || localStorage.getItem("vanilleLang") || "vi";

updateVanilleFooterLanguage(initialFooterLanguage);

document.querySelectorAll(".lang-btn").forEach(button => {
    button.addEventListener("click", () => {
        updateVanilleFooterLanguage(button.dataset.lang);
    });
});

document.addEventListener("vanille-language-change", () => {
    updateVanilleFooterLanguage(
        localStorage.getItem("language") || localStorage.getItem("vanilleLang") || "vi"
    );
});
