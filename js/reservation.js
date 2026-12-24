const MAX_DAYS_AHEAD = 60;
const MAX_GUESTS = 10;
const MAX_NOTE_LENGTH = 200;
const STORAGE_KEY = "reservations";

const form = document.querySelector("#reservation-form");
const { name: nameInput, email, phone, guests, date, time, notes } = form.elements;
const submitButton = document.querySelector("#submit-button");
const formMessage = document.querySelector("#form-message");
const notesCount = document.querySelector("#notes-count");
const confirmation = document.querySelector("#confirmation");

// Dates

function addDays(day, count) {
  const result = new Date(day);
  result.setDate(result.getDate() + count);
  return result;
}

// toISOString() uses UTC and can return the wrong day, so this uses the local date.
function toInputDate(day) {
  const month = String(day.getMonth() + 1).padStart(2, "0");
  const dayOfMonth = String(day.getDate()).padStart(2, "0");
  return `${day.getFullYear()}-${month}-${dayOfMonth}`;
}

function parseInputDate(value) {
  return new Date(`${value}T00:00`);
}

// Returns a time each 30 minutes. The last one is 90 minutes before closing.
function getTimeSlots(dateValue, now) {
  const { open, close } = openingHours[parseInputDate(dateValue).getDay()];
  if (!open) return [];

  const slots = [];
  for (let minutes = open * 60; minutes <= close * 60 - 90; minutes += 30) {
    const hour = String(Math.floor(minutes / 60)).padStart(2, "0");
    const minute = String(minutes % 60).padStart(2, "0");
    slots.push(`${hour}:${minute}`);
  }
  return slots.filter((slot) => new Date(`${dateValue}T${slot}`) > now);
}

// Saved reservations

function loadReservations() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
}

function saveReservations(reservations) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
}

function addReservation() {
  const reservation = {
    id: Date.now(),
    date: date.value,
    time: time.value,
    guests: Number(guests.value),
    name: nameInput.value.trim(),
  };
  saveReservations([...loadReservations(), reservation]);
}

function cancelReservation(id) {
  saveReservations(loadReservations().filter((reservation) => reservation.id !== id));
  renderReservations();
  document.querySelector("#my-reservations-title").focus();
}

function getStartTime(reservation) {
  return new Date(`${reservation.date}T${reservation.time}`);
}

// Validation: each function returns an error message, or an empty string.

function validateName() {
  return nameInput.value.trim().length >= 3 ? "" : "Enter your full name.";
}

function validateEmail() {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? "" : "Use the format name@example.com.";
}

function validatePhone() {
  const digits = phone.value.replace(/[\s()-]/g, "");
  return /^\+?\d{8,15}$/.test(digits) ? "" : "Use the format +383 44 123 456.";
}

function validateGuests() {
  const count = Number(guests.value);
  return Number.isInteger(count) && count >= 1 && count <= MAX_GUESTS ? "" : `Enter a number from 1 to ${MAX_GUESTS}.`;
}

function validateDate() {
  if (!date.value) return "Choose a date.";
  if (date.value < date.min) return "Choose a date that is not in the past.";
  if (date.value > date.max) return `Choose a date in the next ${MAX_DAYS_AHEAD} days.`;

  const { day, open } = openingHours[parseInputDate(date.value).getDay()];
  if (!open) return `We are closed on ${day}.`;
  if (getTimeSlots(date.value, new Date()).length === 0) return "No more tables today.";
  return "";
}

function validateTime() {
  if (!time.value) return "Choose a time.";
  return getTimeSlots(date.value, new Date()).includes(time.value) ? "" : "This time is not available.";
}

const fields = [
  { input: nameInput, validate: validateName },
  { input: email, validate: validateEmail },
  { input: phone, validate: validatePhone },
  { input: guests, validate: validateGuests },
  { input: date, validate: validateDate },
  { input: time, validate: validateTime },
];

function showError(input, message) {
  document.querySelector(`#${input.id}-error`).textContent = message;
  input.setAttribute("aria-invalid", message !== "");
}

function checkField({ input, validate }) {
  const message = validate();
  showError(input, message);
  return message === "";
}

// Page updates

function renderHours() {
  const today = new Date().getDay();
  document.querySelector("#hours-body").innerHTML = openingHours
    .map(({ day, open, close }, index) => {
      const hours = open ? `${formatHour(open)} to ${formatHour(close)}` : "Closed";
      return `<tr class="${index === today ? "is-today" : ""}"><th scope="row">${day}</th><td>${hours}</td></tr>`;
    })
    .join("");
}

// The name comes from the guest, so textContent keeps HTML in it from running.
function createReservationRow(reservation) {
  const row = document.createElement("tr");
  const shortDate = parseInputDate(reservation.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  [shortDate, reservation.time, reservation.guests, reservation.name].forEach((value) => {
    row.insertCell().textContent = value;
  });

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.className = "cancel-button";
  cancelButton.textContent = "Cancel";
  cancelButton.setAttribute("aria-label", `Cancel the reservation on ${shortDate} at ${reservation.time}`);
  cancelButton.addEventListener("click", () => cancelReservation(reservation.id));
  row.insertCell().append(cancelButton);
  return row;
}

function renderReservations() {
  const reservations = loadReservations().sort((a, b) => getStartTime(a) - getStartTime(b));
  document.querySelector("#reservations-body").replaceChildren(...reservations.map(createReservationRow));
  document.querySelector("#reservations-wrapper").hidden = reservations.length === 0;
  document.querySelector("#no-reservations").hidden = reservations.length > 0;
}

function updateTimeOptions() {
  const slots = validateDate() === "" ? getTimeSlots(date.value, new Date()) : [];
  const firstLabel = slots.length ? "Choose a time" : "Choose a date first";

  time.innerHTML = `<option value="">${firstLabel}</option>${slots.map((slot) => `<option>${slot}</option>`).join("")}`;
  time.disabled = slots.length === 0;
}

function updateNotesCount() {
  notesCount.textContent = `${MAX_NOTE_LENGTH - notes.value.length} characters left`;
}

function showConfirmation() {
  const firstName = nameInput.value.trim().split(/\s+/)[0];
  const longDate = parseInputDate(date.value).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const guestText = guests.value === "1" ? "1 guest" : `${Number(guests.value)} guests`;

  document.querySelector("#confirmation-text").textContent =
    `Thank you, ${firstName}. We expect ${guestText} on ${longDate} at ${time.value}.`;
  form.hidden = true;
  confirmation.hidden = false;
  confirmation.focus();
}

function resetForm() {
  form.reset();
  fields.forEach(({ input }) => showError(input, ""));
  updateTimeOptions();
  updateNotesCount();
  confirmation.hidden = true;
  form.hidden = false;
  nameInput.focus();
}

function setSending(isSending) {
  submitButton.disabled = isSending;
  submitButton.textContent = isSending ? "Sending..." : "Reserve the table";
}

// Events

fields.forEach((field) => field.input.addEventListener("change", () => checkField(field)));
date.addEventListener("change", updateTimeOptions);
notes.addEventListener("input", updateNotesCount);
document.querySelector("#new-reservation").addEventListener("click", resetForm);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const invalidFields = fields.filter((field) => !checkField(field));
  if (invalidFields.length > 0) {
    formMessage.textContent = "Correct the marked fields and try again.";
    invalidFields[0].input.focus();
    return;
  }

  formMessage.textContent = "";
  setSending(true);

  // The project has no server, so a timer simulates the request.
  setTimeout(() => {
    setSending(false);
    addReservation();
    renderReservations();
    showConfirmation();
  }, 1000);
});

const today = new Date();
date.min = toInputDate(today);
date.max = toInputDate(addDays(today, MAX_DAYS_AHEAD));
renderHours();
renderReservations();
