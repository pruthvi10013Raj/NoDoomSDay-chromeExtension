async function broadcastFocusVideo(focusVideo) {
    const tabs = await chrome.tabs.query({
        url: "https://www.youtube.com/*"
    });

    for (const tab of tabs) {
        chrome.tabs.sendMessage(tab.id, {
            type: "FOCUS_VIDEO_UPDATED",
            data: focusVideo
        }).catch(() => {});
    }
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.type === "VIDEO_PLAYING") {
        const focusVideo = {
            ...message.data,
            tabId: sender.tab.id,
            windowId: sender.tab.windowId
        };

        chrome.storage.session.set({ focusVideo }).then(async () => {
            await broadcastFocusVideo(focusVideo);
            sendResponse({ success: true });
        }).catch(error => {
            sendResponse({ success: false, error: error.message });
        });

        return true;
    }

    if (message.type === "GET_FOCUS_VIDEO") {
        chrome.storage.session.get("focusVideo").then(result => {
            sendResponse(result.focusVideo || null);
        });

        return true;
    }
});