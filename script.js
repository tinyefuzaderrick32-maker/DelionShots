// Get gallery images
const galleryImages = document.querySelectorAll(".gallery img");

// Get lightbox elements
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");
const imageCounter = document.getElementById("imageCounter");

// Track current image
let currentIndex = 0;

// Display selected image
function showImage(index) {
  currentIndex = index;
  lightboxImage.src = galleryImages[currentIndex].src;
  imageCounter.textContent = `${currentIndex + 1} / ${galleryImages.length}`;
}

// Open lightbox
galleryImages.forEach(function (image, index) {
  image.addEventListener("click", function () {
    showImage(index);
    lightbox.classList.add("active");
  });
});

// Next image
function showNextImage() {
  currentIndex++;
  if (currentIndex >= galleryImages.length) {
    currentIndex = 0;
  }
  showImage(currentIndex);
}

// Previous image
function showPreviousImage() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = galleryImages.length - 1;
  }
  showImage(currentIndex);
}

// Navigation buttons
nextImage.addEventListener("click", showNextImage);
prevImage.addEventListener("click", showPreviousImage);

// Close lightbox
function closeImage() {
  lightbox.classList.remove("active");
}
closeLightbox.addEventListener("click", closeImage);

// Close when clicking outside image
lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    closeImage();
  }
});

// Keyboard controls
document.addEventListener("keydown", function (event) {
  if (!lightbox.classList.contains("active")) {
    return;
  }

  if (event.key === "Escape") {
    closeImage();
  }

  if (event.key === "ArrowRight") {
    showNextImage();
  }

  if (event.key === "ArrowLeft") {
    showPreviousImage();
  }
});

// Touch navigation
let touchStartX = 0;
let touchEndX = 0;
lightboxImage.addEventListener("touchstart", function (event) {
  touchStartX = event.changedTouches[0].screenX;
});
lightboxImage.addEventListener("touchend", function (event) {
  touchEndX = event.changedTouches[0].screenX;
  handleSwipe();
});
// Gallery scroll reveal
const galleryFigures = document.querySelectorAll(".gallery figure");

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);
// Observe each gallery figure
galleryFigures.forEach(function (figure) {
  observer.observe(figure);
});
// Determine swipe direction
function handleSwipe() {
  const swipeDistance = touchEndX - touchStartX;
  if (swipeDistance < -50) {
    showNextImage();
  }
  if (swipeDistance > 50) {
    showPreviousImage();
  }
}
