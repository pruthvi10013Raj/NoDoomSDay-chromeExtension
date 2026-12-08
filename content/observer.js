let recommendationObserver = null;
let replacementScheduled = false;

function startObserver() {
    if (recommendationObserver) return;

    recommendationObserver = new MutationObserver(() => {
        if (!currentFocusVideo || replacementScheduled) return;

        replacementScheduled = true;

        setTimeout(() => {
            replacementScheduled = false;
            replaceRecommendations(currentFocusVideo);
        }, 200);
    });

    recommendationObserver.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["src", "srcset", "href", "title"]
    });

    console.log("NoDoomSDay: Observer started");
}

function stopObserver() {
    recommendationObserver?.disconnect();
    recommendationObserver = null;
}