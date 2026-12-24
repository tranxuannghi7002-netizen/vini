
console.log("VANILLE 3D EFFECT LOADED!");

const tiltCards = document.querySelectorAll(
    ".product-item, .category-card, .product-card"
);

console.log("Số thẻ tìm thấy:", tiltCards.length);

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const isTouchDevice = window.matchMedia(
    "(hover: none)"
).matches;

if (!reduceMotion && !isTouchDevice) {

    tiltCards.forEach(card => {

        card.addEventListener("pointermove", function(event) {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateY =
                ((x - centerX) / centerX) * 5;

            const rotateX =
                -((y - centerY) / centerY) * 5;

            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-5px)
            `;

        });

        card.addEventListener("pointerleave", function() {

            card.style.transform = "";

        });

    });

}
