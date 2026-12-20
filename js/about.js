$(".faq button").on("click", function () {
  const isOpen = $(this).attr("aria-expanded") === "true";

  $(this).attr("aria-expanded", String(!isOpen));
  $(`#${$(this).attr("aria-controls")}`).stop(true, true).slideToggle(250);
});
