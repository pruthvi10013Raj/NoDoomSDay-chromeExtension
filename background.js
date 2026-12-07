chrome.runtime.onInstalled.addListener((message, sender, sendResponse) => {
     if (message.type === "VIDEO_PLAYING") {

        const focusVideo = {
            ...message.data,
            tabId: sender.tab.id,
            windowId: sender.tab.windowId
        };

        chrome.storage.session.set({ focusVideo }).then(() => {
            console.log("Focus video stored:", focusVideo);
            sendResponse({ success: true });
        }).catch(error => {
            sendResponse({ success: false, error: error.message });
        });

        return true;
    }
});
