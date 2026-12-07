console.log("NoDoomSDay: Content script loaded!");

let currentFocusVideo = null;

chrome.runtime.onMessage.addListener((message) => {
    if (message.type === "FOCUS_VIDEO_UPDATED") {
        currentFocusVideo = message.data;
        console.log("Focus video received:", currentFocusVideo);
    }
});

chrome.runtime.sendMessage({
    type: "GET_FOCUS_VIDEO"
}).then(data => {
    currentFocusVideo = data;
    console.log("Initial focus video:", currentFocusVideo);
});