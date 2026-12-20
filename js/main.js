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

function getOpenStatus(now) {
  const today = openingHours[now.getDay()];
  const hour = now.getHours();

  if (today.open && hour >= today.open && hour < today.close) {
    return `Open now, until ${formatHour(today.close)}`;
  }
  if (today.open && hour < today.open) {
    return `Closed now, opens today at ${formatHour(today.open)}`;
  }

  const nextDays = [1, 2, 3, 4, 5, 6, 7].map((offset) => openingHours[(now.getDay() + offset) % 7]);
  const nextOpenDay = nextDays.find((item) => item.open);
  return `Closed now, opens ${nextOpenDay.day} at ${formatHour(nextOpenDay.open)}`;
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  function setOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen);
    toggle.textContent = isOpen ? "Close" : "Menu";
    updateHeader();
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
  const isMenuOpen = document.querySelector(".site-nav").classList.contains("is-open");
  document.querySelector(".site-header").classList.toggle("is-solid", isMenuOpen || window.scrollY > 40);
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
