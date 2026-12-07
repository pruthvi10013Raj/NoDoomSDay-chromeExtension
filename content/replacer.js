function replaceRecommendations(focusVideo) {
    if (!focusVideo) return;

    const cards = document.querySelectorAll(
        VIDEO_SELECTORS.join(",")
    );

    cards.forEach(card => {

        // Replace thumbnail
        const images = card.querySelectorAll(
            "ytd-thumbnail img, yt-thumbnail-view-model img"
        );

        images.forEach(img => {
            img.removeAttribute("srcset");
            img.src = focusVideo.thumbnail;
        });

        // Replace title
        const titles = card.querySelectorAll(
            "#video-title, .yt-lockup-metadata-view-model__title"
        );

        titles.forEach(title => {
            title.textContent = focusVideo.title;
            title.setAttribute("title", focusVideo.title);
        });

        // Replace video links
        const links = card.querySelectorAll(
            'a[href*="/watch"]'
        );

        links.forEach(link => {
            link.href = focusVideo.url;
        });
    });

    console.log("NoDoomSDay: Cards processed:", cards.length);
}