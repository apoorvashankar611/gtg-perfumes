let currentImageIndex = 0;
const galleryImages = document.querySelectorAll(".gallery-image");
const galleryDots = document.querySelectorAll(".dot");
const thumbnails = document.querySelectorAll(".thumbnail");
const totalImages = galleryImages.length;

function showImage(index) {
  if (index < 0) {
    currentImageIndex = totalImages - 1;
  } else if (index >= totalImages) {
    currentImageIndex = 0;
  } else {
    currentImageIndex = index;
  }

  galleryImages.forEach((img, i) => {
    img.classList.toggle("active", i === currentImageIndex);
  });

  galleryDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentImageIndex);
  });

  thumbnails.forEach((thumb, i) => {
    thumb.classList.toggle("active", i === currentImageIndex);
  });
}

document.querySelector(".gallery-arrow-left")?.addEventListener("click", () => {
  showImage(currentImageIndex - 1);
});

document
  .querySelector(".gallery-arrow-right")
  ?.addEventListener("click", () => {
    showImage(currentImageIndex + 1);
  });

galleryDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showImage(index);
  });
});

thumbnails.forEach((thumbnail, index) => {
  thumbnail.addEventListener("click", () => {
    showImage(index);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    showImage(currentImageIndex - 1);
  } else if (e.key === "ArrowRight") {
    showImage(currentImageIndex + 1);
  }
});
