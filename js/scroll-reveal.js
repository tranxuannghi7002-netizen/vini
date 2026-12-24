(() => {
    const revealSelector = [
        "body > section",
        "main > section",
        "main > div",
        ".hero-copy",
        ".hero-visual",
        ".story-collage",
        ".story-content",
        ".review-intro",
        ".review-form",
        ".store-info-item",
        ".contact-details",
        ".contact-form",
        ".contact-row",
        ".product-grid > *",
        ".noel-section",
        ".noel-card",
        ".cart-heading",
        ".cart-section",
        ".cart-item",
        ".cart-summary",
        ".checkout-section",
        ".checkout-product",
        ".store-header",
        ".store-panel",
        ".map-wrapper",
        ".vanille-footer-grid > *",
        ".vanille-footer-bottom"
    ].join(",");
    const prefersReducedMotion = window.matchMedia
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -32px 0px"
    });

    function observeRevealTargets(root) {
        if (root.nodeType !== Node.ELEMENT_NODE) {
            return;
        }

        const targets = [];
        if (root.matches(revealSelector)) {
            targets.push(root);
        }
        targets.push(...root.querySelectorAll(revealSelector));

        targets.forEach(target => {
            if (target.classList.contains("scroll-reveal")) {
                return;
            }

            const siblings = Array.from(target.parentElement.children)
                .filter(sibling => sibling.matches(revealSelector));
            const siblingIndex = siblings.indexOf(target);
            const delay = Math.min(Math.max(siblingIndex, 0), 5) * 80;

            target.classList.add("scroll-reveal");
            target.style.setProperty("--scroll-reveal-delay", `${delay}ms`);
            revealObserver.observe(target);
        });
    }

    observeRevealTargets(document.body);

    const contentObserver = new MutationObserver(records => {
        records.forEach(record => {
            record.addedNodes.forEach(observeRevealTargets);
        });
    });

    contentObserver.observe(document.body, {
        childList: true,
        subtree: true
    });
})();
