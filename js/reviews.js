const reviewForm = document.getElementById("review-form");

if (reviewForm) {
    const reviewInputs = reviewForm.querySelectorAll('input[name="rating"]');
    const reviewStatus = document.getElementById("review-status");
    const reviewList = document.getElementById("public-reviews-list");
    const submitButton = reviewForm.querySelector('button[type="submit"]');
    const displayedReviews = new Map();
    const reviewsReceivedBeforeLoad = new Map();
    const reviewColumns = "id, reviewer_name, rating, comment, created_at";
    const localReviewStorageKey = "vanille-public-reviews";
    let reviewClient = null;
    let localReviewMode = false;
    let statusKey = null;
    let initialReviewsLoaded = false;

    function readLocalReviews() {
        try {
            const storedReviews = JSON.parse(localStorage.getItem(localReviewStorageKey) || "[]");
            return Array.isArray(storedReviews) ? storedReviews : [];
        } catch (error) {
            console.error("Could not read local reviews.", error);
            return [];
        }
    }

    function writeLocalReview(review) {
        const storedReviews = readLocalReviews();
        storedReviews.push(review);

        try {
            localStorage.setItem(
                localReviewStorageKey,
                JSON.stringify(storedReviews.slice(-50))
            );
            return true;
        } catch (error) {
            console.error("Could not save the local review.", error);
            return false;
        }
    }

    function createLocalReviewId() {
        if (window.crypto && typeof window.crypto.randomUUID === "function") {
            return window.crypto.randomUUID();
        }
        return `review-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }

    function translatedReviewText(key) {
        const language = document.documentElement.lang === "en" ? "en" : "vi";
        return translations[language][key];
    }

    function setReviewStatus(key) {
        statusKey = key;
        reviewStatus.textContent = key ? translatedReviewText(key) : "";
        reviewStatus.hidden = !key;
    }

    function createReviewCard(review) {
        const card = document.createElement("article");
        card.className = "public-review-item";
        card.setAttribute("role", "listitem");

        const top = document.createElement("div");
        top.className = "public-review-top";

        const stars = document.createElement("span");
        stars.className = "public-review-stars";
        stars.setAttribute("aria-label", `${review.rating} / 5`);
        stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

        const name = document.createElement("span");
        name.className = "public-review-name";
        name.textContent = review.reviewer_name || translatedReviewText("reviewAnonymous");

        const comment = document.createElement("p");
        comment.className = "public-review-comment";
        comment.textContent = review.comment || translatedReviewText("reviewRatingOnly");

        top.append(stars, name);
        card.append(top, comment);
        return card;
    }

    function renderReviews() {
        const reviews = Array.from(displayedReviews.values())
            .sort((left, right) => {
                const dateOrder = Date.parse(right.created_at) - Date.parse(left.created_at);
                return dateOrder || String(right.id).localeCompare(String(left.id));
            })
            .slice(0, 50);

        reviewList.replaceChildren(...reviews.map(createReviewCard));
    }

    function rememberReview(review) {
        if (!review || !review.id) {
            console.error("Received a review without an id.", review);
            return;
        }

        displayedReviews.set(review.id, review);
        renderReviews();
    }

    reviewInputs.forEach(input => {
        input.addEventListener("change", () => {
            const selectedRating = Number(input.value);

            reviewForm.querySelectorAll(".review-star").forEach(star => {
                const starRating = Number(star.querySelector("input").value);
                star.classList.toggle("is-selected", starRating <= selectedRating);
            });
        });
    });

    reviewForm.addEventListener("submit", async event => {
        event.preventDefault();

        const ratingInput = reviewForm.querySelector('input[name="rating"]:checked');
        const rating = ratingInput ? Number(ratingInput.value) : 0;
        const name = reviewForm.elements.reviewerName.value.trim();
        const comment = reviewForm.elements.reviewMessage.value.trim();

        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            reviewStatus.textContent = document.documentElement.lang === "en"
                ? "Please choose a star rating before continuing."
                : "Vui lòng chọn số sao trước khi tiếp tục.";
            reviewStatus.hidden = false;
            reviewForm.querySelector('input[name="rating"]').focus();
            return;
        }

        submitButton.disabled = true;
        setReviewStatus("reviewSubmitting");

        if (localReviewMode) {
            const localReview = {
                id: createLocalReviewId(),
                reviewer_name: name || null,
                rating,
                comment: comment || null,
                created_at: new Date().toISOString()
            };

            if (!writeLocalReview(localReview)) {
                setReviewStatus("reviewSubmitError");
                submitButton.disabled = false;
                return;
            }

            reviewForm.reset();
            reviewForm.querySelectorAll(".review-star").forEach(star => {
                star.classList.remove("is-selected");
            });
            rememberReview(localReview);
            setReviewStatus("reviewSubmitSuccess");
            submitButton.disabled = false;

            if (reviewList) {
                window.requestAnimationFrame(() => {
                    reviewList.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
                });
            }
            return;
        }

        let response;
        try {
            response = await reviewClient
                .from("reviews")
                .insert({
                    reviewer_name: name || null,
                    rating,
                    comment: comment || null
                })
                .select(reviewColumns)
                .single();
        } catch (error) {
            console.error("Could not submit the review.", error);
            setReviewStatus("reviewSubmitError");
            submitButton.disabled = false;
            return;
        }

        if (response.error || !response.data) {
            console.error("Could not submit the review.", response.error || "No review returned.");
            setReviewStatus("reviewSubmitError");
            submitButton.disabled = false;
            return;
        }

        reviewForm.reset();
        reviewForm.querySelectorAll(".review-star").forEach(star => {
            star.classList.remove("is-selected");
        });
        rememberReview(response.data);
        setReviewStatus("reviewSubmitSuccess");
        submitButton.disabled = false;

        if (reviewList) {
            window.requestAnimationFrame(() => {
                reviewList.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            });
        }
    });

    document.addEventListener("vanille-language-change", () => {
        if (statusKey) {
            setReviewStatus(statusKey);
        }
        renderReviews();
    });

    const config = window.VANILLE_REVIEW_CONFIG;
    const hasConfiguration = config
        && typeof config.projectUrl === "string"
        && typeof config.publishableKey === "string"
        && config.projectUrl.trim()
        && config.publishableKey.trim();

    if (!hasConfiguration) {
        localReviewMode = true;
        readLocalReviews().forEach(review => displayedReviews.set(review.id, review));
        initialReviewsLoaded = true;
        renderReviews();
    } else if (!window.supabase || typeof window.supabase.createClient !== "function") {
        console.error("The Supabase JavaScript client did not load.");
        submitButton.disabled = true;
        setReviewStatus("reviewConfigError");
    } else {
        try {
            reviewClient = window.supabase.createClient(
                config.projectUrl.trim(),
                config.publishableKey.trim()
            );
        } catch (error) {
            console.error("Could not initialize the Supabase review client.", error);
            submitButton.disabled = true;
            setReviewStatus("reviewConfigError");
        }
    }

    if (reviewClient) {
        reviewClient
            .channel("vanille-public-reviews")
            .on(
                "postgres_changes",
                { event: "INSERT", schema: "public", table: "reviews" },
                payload => {
                    if (!initialReviewsLoaded) {
                        reviewsReceivedBeforeLoad.set(payload.new.id, payload.new);
                    }
                    rememberReview(payload.new);
                }
            )
            .subscribe((status, error) => {
                if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
                    console.error("Live review updates failed.", status, error);
                    setReviewStatus("reviewRealtimeError");
                }
            });

        (async () => {
            let response;
            try {
                response = await reviewClient
                    .from("reviews")
                    .select(reviewColumns)
                    .order("created_at", { ascending: false })
                    .order("id", { ascending: false })
                    .limit(50);
            } catch (error) {
                console.error("Could not load reviews.", error);
                setReviewStatus("reviewLoadError");
                return;
            }

            if (response.error || !Array.isArray(response.data)) {
                console.error("Could not load reviews.", response.error || "No review list returned.");
                setReviewStatus("reviewLoadError");
                return;
            }

            response.data.forEach(review => displayedReviews.set(review.id, review));
            reviewsReceivedBeforeLoad.forEach(review => displayedReviews.set(review.id, review));
            initialReviewsLoaded = true;
            renderReviews();
        })();
    }
}
