// This page uses jQuery for the DOM, the events, and the fade effects.

const $grid = $(".gallery-grid");
const $photos = $(".photo");
const $lightboxImage = $("#lightbox-image");
const lightbox = document.querySelector("#lightbox");

let visiblePhotos = $photos.toArray();
let currentIndex = 0;

function filterPhotos(category) {
  visiblePhotos = $photos.toArray().filter((photo) => category === "all" || photo.dataset.category === category);

  $grid.stop(true, true).fadeOut(200, () => {
    $photos.hide();
    $(visiblePhotos).show();
    $grid.toggleClass("is-filtered", category !== "all").fadeIn(300);
  });
}

function showPhoto(index) {
  // The sum keeps the index positive when the user goes back from the first photo.
  currentIndex = (index + visiblePhotos.length) % visiblePhotos.length;
  const image = $(visiblePhotos[currentIndex]).find("img")[0];

  $lightboxImage.stop(true, true).hide().attr({ src: image.src, alt: image.alt }).fadeIn(300);
  $("#lightbox-caption").text(`${image.alt} (${currentIndex + 1} of ${visiblePhotos.length})`);
}

$(".filter-btn").on("click", function () {
  $(".filter-btn").attr("aria-pressed", "false");
  $(this).attr("aria-pressed", "true");
  filterPhotos($(this).data("filter"));
});

$photos.on("click", function () {
  lightbox.showModal();
  showPhoto(visiblePhotos.indexOf(this));
});

$("#previous-photo").on("click", () => showPhoto(currentIndex - 1));
$("#next-photo").on("click", () => showPhoto(currentIndex + 1));
$("#close-lightbox").on("click", () => lightbox.close());

$(lightbox).on("keydown", (event) => {
  if (event.key === "ArrowLeft") showPhoto(currentIndex - 1);
  if (event.key === "ArrowRight") showPhoto(currentIndex + 1);
});

// A click on the dark area around the photo closes the lightbox.
$(lightbox).on("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
