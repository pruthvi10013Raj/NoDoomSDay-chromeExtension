document.addEventListener("playing", (event) => {
    if (event.target instanceof HTMLVideoElement) {
        console.log("NoDoomSDay: Video playing");
    }
}, true);

document.addEventListener("pause", (event) => {
    if (event.target instanceof HTMLVideoElement) {
        console.log("NoDoomSDay: Video paused");
    }
}, true);

document.addEventListener("ended", (event) => {
    if (event.target instanceof HTMLVideoElement) {
        console.log("NoDoomSDay: Video ended");
    }
}, true);