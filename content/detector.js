function getVideoDetails() {
    const video = document.querySelector("video");
    const videoId = new URLSearchParams(window.location.search).get("v");

    if (!video || !videoId) return null;

    return {
        videoId: videoId,
        title: document.title.replace(/ - YouTube$/, ""),
        thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        url: `https://www.youtube.com/watch?v=${videoId}`,
        duration: video.duration,
        isPlaying: !video.paused && !video.ended
    };
}

document.addEventListener("playing", (event) => {
    if (event.target instanceof HTMLVideoElement) {
        const videoDetails = getVideoDetails();

        if (!videoDetails) return;

        chrome.runtime.sendMessage({
            type: "VIDEO_PLAYING",
            data: videoDetails
        });

        console.log("Video details sent:", videoDetails);
    }
}, true);

document.addEventListener("pause", (event) => {
    if (event.target instanceof HTMLVideoElement) {
        console.log("NoDoomSDay: Video paused");
        console.log("NoDoomSDay:", getVideoDetails());
    }
}, true);

document.addEventListener("ended", (event) => {
    if (event.target instanceof HTMLVideoElement) {
        console.log("NoDoomSDay: Video ended");
        console.log("NoDoomSDay:", getVideoDetails());
    }
}, true);