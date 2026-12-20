// Background videos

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

// Clock and countdown

function formatDuration(milliseconds) {
  const seconds = Math.floor(milliseconds / 1000);
  const parts = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60];
  return parts.map((part) => String(part).padStart(2, "0")).join(":");
}

function updateClock() {
  const now = new Date();
  const { isOpen, openTime, closeTime } = getNextChange(now);
  const minutes = now.getHours() * 60 + now.getMinutes();

  document.querySelector("#clock-label").textContent = isOpen ? "The bar closes in" : "The bar opens in";
  document.querySelector("#clock-note").textContent = isOpen ? "Come in." : "See you soon.";
  document.querySelector("#countdown").textContent = formatDuration((isOpen ? closeTime : openTime) - now);
  document.querySelector("#hour-hand").style.transform = `rotate(${minutes / 2}deg)`;
  document.querySelector("#minute-hand").style.transform = `rotate(${minutes * 6}deg)`;
}

updateClock();
setInterval(updateClock, 1000);

// Plate of the day. The index is the same as Date.getDay(). Monday is closed.

const dayPlates = [
  { name: "Roast Lamb", image: "roast-lamb" },
  null,
  { name: "Mushroom Risotto", image: "risotto" },
  { name: "Prawn Spaghetti", image: "prawn-spaghetti" },
  { name: "Maison Burger", image: "burger" },
  { name: "Charcuterie Board", image: "charcuterie" },
  { name: "Roast Lamb", image: "roast-lamb" },
];

function showDayPlate() {
  // On a closed day, this shows the plate of the next open day.
  const dayIndex = getNextChange(new Date()).openTime.getDay();
  const plate = dayPlates[dayIndex];
  const image = document.querySelector("#day-image");

  document.querySelector("#day-label").textContent = `${openingHours[dayIndex].day} plate`;
  document.querySelector("#day-name").textContent = plate.name;
  image.src = `images/menu/${plate.image}.webp`;
  image.alt = plate.name;
}

showDayPlate();
