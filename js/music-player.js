(() => {
    "use strict";

    const TRACK_KEY = "vanille:christmas-track";
    const DISMISSED_KEY = "vanille:christmas-playlist-dismissed";
    const coverRoot = new URL("../images/music/", document.currentScript.src);
    const musicRoot = new URL("../music/", document.currentScript.src);
    const tracks = [
        { id: "all-i-want", title: "All I Want for Christmas Is You", src: "1.mp3" },
        { id: "last-christmas", title: "Last Christmas", src: "2.mp3" },
        { id: "jingle-bell-rock", title: "Jingle Bell Rock", src: "3.mp3" },
        { id: "feliz-navidad", title: "Feliz Navidad", src: "4.mp3" },
        { id: "let-it-snow", title: "Let It Snow! Let It Snow! Let It Snow!", src: "5.mp3" }
    ];
    const translations = {
        en: {
            contact: "Quick contact",
            phone: "Call hotline 0937 361 092",
            callTitle: "Call now: 0937 361 092",
            zalo: "Chat on Zalo",
            messenger: "Chat on Messenger",
            backToTop: "Back to top",
            chooseTrack: "Choose a Christmas song",
            openPlaylist: "Open Christmas playlist",
            eyebrow: "A little holiday moment",
            heading: "Christmas Playlist",
            description: "Choose a song from the list to play it.",
            later: "Maybe later",
            close: "Close playlist",
            selected: "Selected: ",
            unselected: "No song selected",
            audioLabel: "Music player",
            autoplayBlocked: "Your browser blocked automatic playback. Choose a track to start the music.",
            audioError: "This MP3 could not be played. Check that the file is available and valid."
        },
        vi: {
            contact: "Liên hệ nhanh",
            phone: "Gọi hotline 0937 361 092",
            callTitle: "Gọi ngay: 0937 361 092",
            zalo: "Chat qua Zalo",
            messenger: "Chat qua Messenger",
            backToTop: "Lên đầu trang",
            chooseTrack: "Chọn một bài nhạc Giáng sinh",
            openPlaylist: "Mở danh sách nhạc Giáng sinh",
            eyebrow: "Một chút không khí lễ hội",
            heading: "Danh sách nhạc Giáng sinh",
            description: "Chọn một bài trong danh sách để phát nhạc.",
            later: "Để sau",
            close: "Đóng danh sách nhạc",
            selected: "Đang chọn: ",
            unselected: "Chưa chọn bài",
            audioLabel: "Trình phát nhạc",
            autoplayBlocked: "Trình duyệt chặn tự phát nhạc. Hãy chọn một bài để bắt đầu phát.",
            audioError: "Không phát được MP3 này. Hãy kiểm tra tệp có tồn tại và đúng định dạng."
        }
    };
    const storedLanguage = window.localStorage.getItem("language")
        || window.localStorage.getItem("vanilleLang")
        || document.documentElement.lang;
    let language = storedLanguage.toLowerCase().startsWith("en") ? "en" : "vi";
    let copy = translations[language];

    function makeContactWidget() {
        const widget = document.createElement("div");
        widget.className = "floating-contact";
        widget.setAttribute("aria-label", copy.contact);

        const phone = document.createElement("a");
        phone.href = "tel:0937361092";
        phone.className = "fc-btn fc-phone";
        phone.setAttribute("aria-label", copy.phone);
        phone.title = copy.callTitle;
        phone.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>';

        const zalo = document.createElement("a");
        zalo.href = "https://zalo.me/0937361092";
        zalo.target = "_blank";
        zalo.rel = "noopener noreferrer";
        zalo.className = "fc-btn fc-zalo";
        zalo.setAttribute("aria-label", copy.zalo);
        zalo.title = "Zalo";
        zalo.innerHTML = '<span class="zalo-badge" aria-hidden="true"><span class="zalo-box">Z</span><span class="zalo-rest">alo</span></span>';

        const messenger = document.createElement("a");
        messenger.href = "https://m.me/vanille.patisserie";
        messenger.target = "_blank";
        messenger.rel = "noopener noreferrer";
        messenger.className = "fc-btn fc-messenger";
        messenger.setAttribute("aria-label", copy.messenger);
        messenger.title = "Messenger";
        messenger.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.91 1.45 5.5 3.72 7.2V22l3.4-1.87c.9.25 1.87.38 2.88.38 5.52 0 10-4.14 10-9.25S17.52 2 12 2zm1.06 12.44-2.55-2.72-4.98 2.72 5.48-5.81 2.61 2.72 4.92-2.72-5.48 5.81z"/></svg>';

        const topButton = document.createElement("button");
        topButton.type = "button";
        topButton.className = "fc-btn fc-top";
        topButton.setAttribute("aria-label", copy.backToTop);
        topButton.title = copy.backToTop;
        topButton.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
        topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

        widget.append(phone, zalo, messenger, topButton);
        document.body.appendChild(widget);
        return widget;
    }

    function makeMusicButton() {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "fc-btn fc-music";
        button.setAttribute("aria-label", copy.chooseTrack);
        button.title = copy.chooseTrack;

        const vinyl = document.createElement("span");
        vinyl.className = "fc-vinyl";
        vinyl.setAttribute("aria-hidden", "true");
        button.appendChild(vinyl);

        return { button, vinyl };
    }

    function makeModal() {
        const modal = document.createElement("div");
        modal.className = "vanille-music-modal";
        modal.hidden = true;

        const dialog = document.createElement("section");
        dialog.className = "vanille-music-dialog";
        dialog.setAttribute("role", "dialog");
        dialog.setAttribute("aria-modal", "true");
        dialog.setAttribute("aria-labelledby", "vanille-music-heading");
        dialog.setAttribute("aria-describedby", "vanille-music-description");
        dialog.tabIndex = -1;

        const close = document.createElement("button");
        close.type = "button";
        close.className = "vanille-music-close";
        close.setAttribute("aria-label", copy.close);
        close.innerHTML = "&times;";

        const header = document.createElement("header");
        header.className = "vanille-music-header";
        const eyebrow = document.createElement("p");
        eyebrow.className = "vanille-music-eyebrow";
        eyebrow.textContent = copy.eyebrow;
        const heading = document.createElement("h2");
        heading.className = "vanille-music-title";
        heading.id = "vanille-music-heading";
        heading.textContent = copy.heading;
        const description = document.createElement("p");
        description.className = "vanille-music-description";
        description.id = "vanille-music-description";
        description.textContent = copy.description;
        header.append(eyebrow, heading, description);

        const content = document.createElement("div");
        content.className = "vanille-music-content";
        const stage = document.createElement("div");
        stage.className = "vanille-cover-stage";
        stage.setAttribute("aria-hidden", "true");
        const coverImage = document.createElement("img");
        coverImage.className = "vanille-featured-cover";
        coverImage.src = new URL("jingle-bell-rock-dj.png", coverRoot).href;
        coverImage.alt = "";
        stage.appendChild(coverImage);

        const list = document.createElement("div");
        list.className = "vanille-track-list";
        list.setAttribute("role", "group");
        list.setAttribute("aria-label", copy.heading);

        const trackButtons = new Map();
        tracks.forEach((track, index) => {
            const option = document.createElement("button");
            option.type = "button";
            option.className = "vanille-track-option";
            option.dataset.trackId = track.id;

            const art = document.createElement("span");
            art.className = "vanille-track-art";
            art.textContent = `${index + 1}.`;
            art.setAttribute("aria-hidden", "true");

            const title = document.createElement("span");
            title.className = "vanille-track-name";
            title.textContent = track.title;

            const check = document.createElement("span");
            check.className = "vanille-track-check";
            check.textContent = "✓";
            check.setAttribute("aria-hidden", "true");

            option.append(art, title, check);
            list.appendChild(option);
            trackButtons.set(track.id, option);
        });

        content.append(stage, list);

        const audio = document.createElement("audio");
        audio.className = "vanille-track-player";
        audio.controls = true;
        audio.autoplay = true;
        audio.preload = "auto";
        audio.setAttribute("aria-label", copy.audioLabel);

        const later = document.createElement("button");
        later.type = "button";
        later.className = "vanille-music-later";
        later.textContent = copy.later;

        dialog.append(close, header, content, audio, later);
        modal.appendChild(dialog);
        document.body.appendChild(modal);

        return { modal, dialog, close, later, trackButtons, eyebrow, heading, description, list, audio };
    }

    const contactWidget = document.querySelector(".floating-contact") || makeContactWidget();
    const { button: musicButton, vinyl } = makeMusicButton();
    contactWidget.prepend(musicButton);
    const { modal, dialog, close, later, trackButtons, eyebrow, heading, description, list, audio } = makeModal();

    function getSavedTrack() {
        const id = window.localStorage.getItem(TRACK_KEY);
        return tracks.find((track) => track.id === id) || null;
    }

    function renderSelection() {
        const selected = getSavedTrack();
        if (selected) {
            const selectedSource = new URL(selected.src, musicRoot).href;
            if (audio.dataset.trackId !== selected.id) {
                audio.src = selectedSource;
                audio.dataset.trackId = selected.id;
                audio.load();
            }
        }
        vinyl.classList.toggle("is-spinning", !audio.paused);
        musicButton.setAttribute("aria-label", selected
            ? `${copy.openPlaylist}. ${copy.selected}${selected.title}`
            : copy.chooseTrack);
        musicButton.title = selected
            ? `${copy.selected}${selected.title}`
            : copy.unselected;

        trackButtons.forEach((option, id) => {
            const isSelected = selected && selected.id === id;
            option.classList.toggle("is-selected", Boolean(isSelected));
            option.setAttribute("aria-pressed", String(Boolean(isSelected)));
        });
    }

    function setLanguage(nextLanguage) {
        language = nextLanguage === "en" ? "en" : "vi";
        copy = translations[language];
        document.documentElement.lang = language;

        contactWidget.setAttribute("aria-label", copy.contact);
        const phone = contactWidget.querySelector(".fc-phone");
        const zalo = contactWidget.querySelector(".fc-zalo");
        const messenger = contactWidget.querySelector(".fc-messenger");
        const topButton = contactWidget.querySelector(".fc-top");
        phone.setAttribute("aria-label", copy.phone);
        phone.title = copy.callTitle;
        zalo.setAttribute("aria-label", copy.zalo);
        messenger.setAttribute("aria-label", copy.messenger);
        topButton.setAttribute("aria-label", copy.backToTop);
        topButton.title = copy.backToTop;

        close.setAttribute("aria-label", copy.close);
        audio.setAttribute("aria-label", copy.audioLabel);
        eyebrow.textContent = copy.eyebrow;
        heading.textContent = copy.heading;
        description.textContent = copy.description;
        list.setAttribute("aria-label", copy.heading);
        later.textContent = copy.later;
        renderSelection();
    }

    function closeModal(rememberDismissal) {
        modal.hidden = true;
        document.body.classList.remove("music-modal-open");
        if (rememberDismissal && !getSavedTrack()) {
            window.localStorage.setItem(DISMISSED_KEY, "1");
        }
        musicButton.focus();
    }

    function openModal() {
        modal.hidden = false;
        document.body.classList.add("music-modal-open");
        renderSelection();
        dialog.focus();
    }

    musicButton.addEventListener("click", openModal);
    close.addEventListener("click", () => closeModal(true));
    later.addEventListener("click", () => closeModal(true));
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal(true);
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.hidden) {
            closeModal(true);
        }
    });

    trackButtons.forEach((option, id) => {
        option.addEventListener("click", () => {
            window.localStorage.setItem(TRACK_KEY, id);
            window.localStorage.setItem(DISMISSED_KEY, "1");

            const selectedTrack = tracks.find(track => track.id === id);
            if (selectedTrack) {
                audio.src = new URL(selectedTrack.src, musicRoot).href;
                audio.dataset.trackId = id;
                renderSelection();
                audio.play().catch(error => {
                    console.error("Could not play the selected track.", error);
                    description.textContent = error.name === "NotAllowedError"
                        ? copy.autoplayBlocked
                        : copy.audioError;
                });
            } else {
                renderSelection();
            }
        });
    });

    audio.addEventListener("play", () => {
        vinyl.classList.add("is-spinning");
    });
    audio.addEventListener("pause", () => {
        vinyl.classList.remove("is-spinning");
    });
    audio.addEventListener("ended", () => {
        vinyl.classList.remove("is-spinning");
    });

    window.addEventListener("storage", (event) => {
        if (event.key === TRACK_KEY) {
            renderSelection();
        }
    });
    document.addEventListener("vanille-language-change", (event) => {
        if (event.detail && event.detail.lang) {
            setLanguage(event.detail.lang);
        }
    });
    document.querySelectorAll(".lang-btn").forEach((button) => {
        button.addEventListener("click", () => setLanguage(button.dataset.lang));
    });

    const initialTrack = getSavedTrack() || tracks[0];
    window.localStorage.setItem(TRACK_KEY, initialTrack.id);
    audio.src = new URL(initialTrack.src, musicRoot).href;
    audio.dataset.trackId = initialTrack.id;
    renderSelection();
    audio.play().catch(error => {
        console.error("Could not autoplay the selected track.", error);
        if (error.name === "NotAllowedError") {
            description.textContent = copy.autoplayBlocked;
        } else {
            description.textContent = copy.audioError;
        }
        openModal();
    });
})();
