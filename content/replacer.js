function replaceRecommendations(focusVideo) {
    if (!focusVideo) return;

    const cards = document.querySelectorAll(
        VIDEO_SELECTORS.join(",")
    );

    cards.forEach(card => {

        const images = card.querySelectorAll(
            "ytd-thumbnail img, yt-thumbnail-view-model img"
        );

        images.forEach(img => {
            if (img.hasAttribute("srcset")) {
                img.removeAttribute("srcset");
            }

            if (img.src !== focusVideo.thumbnail) {
                img.src = focusVideo.thumbnail;
            }
        });

        const titles = card.querySelectorAll(
            "#video-title, .yt-lockup-metadata-view-model__title"
        );

        titles.forEach(title => {
            if (title.textContent !== focusVideo.title) {
                title.textContent = focusVideo.title;
            }

            if (title.title !== focusVideo.title) {
                title.title = focusVideo.title;
            }
        });

        const links = card.querySelectorAll(
            'a[href*="/watch"]'
        );

        links.forEach(link => {
            if (link.href !== focusVideo.url) {
                link.href = focusVideo.url;
            }
        });
    });
}