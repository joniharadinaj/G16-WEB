// Shared by every page: opening hours, navigation, footer, and scroll effects.

// The index is the same as Date.getDay(): 0 is Sunday. A closed day has no hours.
const openingHours = [
  { day: "Sunday", open: 12, close: 22 },
  { day: "Monday" },
  { day: "Tuesday", open: 17, close: 23 },
  { day: "Wednesday", open: 17, close: 23 },
  { day: "Thursday", open: 17, close: 23 },
  { day: "Friday", open: 17, close: 24 },
  { day: "Saturday", open: 17, close: 24 },
];

function formatHour(hour) {
  return `${String(hour % 24).padStart(2, "0")}:00`;
}

function getTimeOn(date, dayOffset, hour) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + dayOffset, hour);
}

// Finds the next time when the restaurant opens or closes.
function getNextChange(now) {
  for (let offset = 0; offset <= 7; offset += 1) {
    const { open, close } = openingHours[(now.getDay() + offset) % 7];
    if (open) {
      const openTime = getTimeOn(now, offset, open);
      const closeTime = getTimeOn(now, offset, close);
      if (now < openTime) return { isOpen: false, openTime, closeTime };
      if (now < closeTime) return { isOpen: true, openTime, closeTime };
    }
  }
}

function getOpenStatus(now) {
  const { isOpen, openTime, closeTime } = getNextChange(now);
  if (isOpen) return `Open now, until ${formatHour(closeTime.getHours())}`;

  const isToday = openTime.toDateString() === now.toDateString();
  const day = isToday ? "today" : openingHours[openTime.getDay()].day;
  return `Closed now, opens ${day} at ${formatHour(openTime.getHours())}`;
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  function setOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    // The keyboard focus must not go to the page behind the navigation.
    document.querySelectorAll("main, footer").forEach((element) => {
      element.inert = isOpen;
    });
    document.body.style.overflow = isOpen ? "hidden" : "";
    toggle.setAttribute("aria-expanded", isOpen);
    toggle.textContent = isOpen ? "Close" : "Menu";
  }

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function updateHeader() {
  document.querySelector(".site-header").classList.toggle("is-solid", window.scrollY > 40);
}

function setupFooter() {
  const now = new Date();
  document.querySelector("#year").textContent = now.getFullYear();
  document.querySelector("#open-status").textContent = getOpenStatus(now);
}

function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach((entry) => {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
  });

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

// jQuery gives the fade effect for the "back to top" button.
function setupBackToTop() {
  const $button = $(".back-to-top");

  $(window).on("scroll", () => {
    if ($(window).scrollTop() > 600) {
      $button.fadeIn(200);
    } else {
      $button.fadeOut(200);
    }
  });

  $button.on("click", () => window.scrollTo({ top: 0 }));
}

setupNavigation();
setupFooter();
setupReveal();
setupBackToTop();
updateHeader();
window.addEventListener("scroll", updateHeader);
