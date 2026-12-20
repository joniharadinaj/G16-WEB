const videos = document.querySelectorAll("video");
const videoToggle = document.querySelector(".video-toggle");

function setPlaying(isPlaying) {
  videos.forEach((video) => {
    if (isPlaying) {
      // The browser can block playback, for example in low power mode.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  });
  videoToggle.textContent = isPlaying ? "Pause video" : "Play video";
}

videoToggle.addEventListener("click", () => setPlaying(videos[0].paused));

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
setPlaying(!prefersReducedMotion);
