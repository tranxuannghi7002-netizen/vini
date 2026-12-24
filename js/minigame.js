

(() => {
    "use strict";


    const $ = id => document.getElementById(id);

    const modal = $("game-modal");
    const openButton = $("open-game-btn");
    const closeButton = $("close-game");

    const grid = $("memory-grid");
    const message = $("game-message");
    const result = $("game-result");

    const scoreText = $("game-score");
    const movesText = $("game-moves");
    const pairsText = $("game-pairs");

    const wonCode = $("won-code");
    const useVoucherButton = $("use-voucher-btn");

    const voucherInput = $("voucher-code");
    const applyVoucherButton = $("apply-voucher");


    const requiredElements = [
        modal,
        openButton,
        closeButton,
        grid,
        message,
        result,
        scoreText,
        movesText,
        pairsText,
        wonCode,
        useVoucherButton
    ];

    if (requiredElements.some(element => !element)) {

        console.error(
            "VANILLE: Mini Game HTML is missing required elements."
        );

        return;

    }



const FOODS = [
    { id: "strawberry", emoji: "🍓", name: "STRAWBERRY" },
    { id: "cake", emoji: "🍰", name: "CAKE" },
    { id: "cupcake", emoji: "🧁", name: "CUPCAKE" },
    { id: "croissant", emoji: "🥐", name: "CROISSANT" },
    { id: "macaron", emoji: "🍪", name: "MACARON" },
    { id: "cherry", emoji: "🍒", name: "CHERRY" },
    { id: "donut", emoji: "🍩", name: "DONUT" },
    { id: "peach", emoji: "🍑", name: "PEACH" }
];



    const VOUCHERS = [
        "VANILLE10",
        "VANILLE15",
        "FREESHIP"
    ];

    const STORAGE_KEY = "vanille_won_code";


    let firstCard = null;

    let moves = 0;
    let score = 0;
    let matchedPairs = 0;

    let locked = false;
    let gameFinished = false;

    let currentVoucher = null;

    let mismatchTimer = null;
    let finishTimer = null;


    function shuffle(array) {

        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [result[i], result[j]] =
                [result[j], result[i]];

        }

        return result;

    }


    function updateStats() {

        scoreText.textContent = score;
        movesText.textContent = moves;

        pairsText.textContent =
            `${matchedPairs}/${FOODS.length}`;

    }


    function createCard(food) {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "vg-card";

        card.setAttribute(
            "aria-label",
            "Thẻ bí mật"
        );

        const inner = document.createElement("span");

        inner.className = "vg-card-inner";

        const back = document.createElement("span");

        back.className =
            "vg-card-face vg-card-back";

        const front = document.createElement("span");

        front.className =
            "vg-card-face vg-card-front";

        const foodIcon = document.createElement("span");

        foodIcon.className = "vg-food";
        foodIcon.textContent = food.emoji;

        const foodName = document.createElement("small");

        foodName.textContent = food.name;

        front.append(foodIcon, foodName);

        inner.append(back, front);

        card.appendChild(inner);

        card.addEventListener("click", () => {

            flipCard(card, food);

        });

        return card;

    }


    function resetGame() {

        if (mismatchTimer !== null) {

            clearTimeout(mismatchTimer);
            mismatchTimer = null;

        }

        if (finishTimer !== null) {

            clearTimeout(finishTimer);
            finishTimer = null;

        }

        firstCard = null;

        moves = 0;
        score = 0;
        matchedPairs = 0;

        locked = false;
        gameFinished = false;

        currentVoucher = null;

        result.classList.add("hidden");
        grid.classList.remove("hidden");

        message.textContent =
            "Thỏ trắng đang chờ bạn khám phá những chiếc bánh! 🐰";


        const cards = shuffle([
            ...FOODS,
            ...FOODS
        ]);

        grid.replaceChildren();

        cards.forEach(food => {

            grid.appendChild(
                createCard(food)
            );

        });

        updateStats();

    }


    function flipCard(card, food) {

        if (locked || gameFinished) return;

        if (
            card.classList.contains("is-flipped") ||
            card.classList.contains("is-matched")
        ) {
            return;
        }


        card.classList.add("is-flipped");

        card.setAttribute(
            "aria-label",
            food.name
        );


        if (!firstCard) {

            firstCard = {
                card: card,
                food: food
            };

            return;

        }


        moves++;

        const secondCard = {
            card: card,
            food: food
        };

        locked = true;

        updateStats();


        if (firstCard.food.id === secondCard.food.id) {

            firstCard.card.classList.add("is-matched");

            secondCard.card.classList.add("is-matched");

            firstCard.card.disabled = true;
            secondCard.card.disabled = true;

            matchedPairs++;

            score += 50;

            message.textContent =
                "YAY! Bạn tìm đúng cặp bánh rồi! ✨";

            firstCard = null;

            locked = false;

            updateStats();


            if (matchedPairs === FOODS.length) {

                gameFinished = true;

                message.textContent =
                    "Thỏ trắng đã tìm được kho báu bánh ngọt! 💗";

                finishTimer = setTimeout(() => {

                    finishGame();

                }, 800);

            }

            return;

        }


        const previousCard = firstCard;

        firstCard = null;

        message.textContent =
            "Ôi, chưa đúng rồi! Thử thêm lần nữa nhé! 🍓";

        mismatchTimer = setTimeout(() => {

            previousCard.card.classList.remove(
                "is-flipped"
            );

            secondCard.card.classList.remove(
                "is-flipped"
            );

            previousCard.card.setAttribute(
                "aria-label",
                "Thẻ bí mật"
            );

            secondCard.card.setAttribute(
                "aria-label",
                "Thẻ bí mật"
            );

            locked = false;

            mismatchTimer = null;

            message.textContent =
                "Tìm thêm một cặp bánh nào! 🐰";

        }, 850);

    }


    function finishGame() {

        if (!gameFinished) return;


        const randomIndex = Math.floor(
            Math.random() * VOUCHERS.length
        );

        currentVoucher = VOUCHERS[randomIndex];

        score += 100;

        updateStats();


        grid.classList.add("hidden");


        message.textContent =
            "CHÚC MỪNG! Bạn đã hoàn thành thử thách! 🎉";

        wonCode.textContent = currentVoucher;

        result.classList.remove("hidden");


        try {

            localStorage.setItem(
                STORAGE_KEY,
                currentVoucher
            );

            localStorage.setItem(
                "vanille_won_time",
                new Date().toISOString()
            );

        } catch (error) {

            console.warn(
                "VANILLE: Cannot save voucher.",
                error
            );

        }

        finishTimer = null;

    }


    function openGame() {

        resetGame();

        modal.classList.add("active");

        modal.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.style.overflow = "hidden";

        closeButton.focus();

    }


    function closeGame() {

        modal.classList.remove("active");

        modal.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.style.overflow = "";

        openButton.focus();

    }


    function useVoucher() {

        if (!currentVoucher) return;

        if (!voucherInput || !applyVoucherButton) {

            console.error(
                "VANILLE: Checkout voucher elements missing."
            );

            return;

        }


        voucherInput.value = currentVoucher;

        voucherInput.dispatchEvent(
            new Event("input", {
                bubbles: true
            })
        );

        voucherInput.dispatchEvent(
            new Event("change", {
                bubbles: true
            })
        );


        closeGame();


        applyVoucherButton.click();

    }


    openButton.addEventListener(
        "click",
        openGame
    );

    closeButton.addEventListener(
        "click",
        closeGame
    );

    useVoucherButton.addEventListener(
        "click",
        useVoucher
    );


    modal.addEventListener("click", event => {

        if (event.target === modal) {

            closeGame();

        }

    });


    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            modal.classList.contains("active")
        ) {

            closeGame();

        }

    });


    modal.setAttribute(
        "aria-hidden",
        "true"
    );

    console.log(
        "🐰 VANILLE SWEET WONDERLAND READY!"
    );

})();
