const IMAGES = [
  "./image/image-1.jpg",
  "./image/image-2.jpg",
  "./image/image-3.jpg",
  "./image/image-4.jpg",
  "./image/image-5.jpg"
];

const slidesContainer = document.querySelector(".slides");
const thumbnailsContainer = document.querySelector(".thumbnails");

let currentIndex = 0;


IMAGES.forEach(src => {
  const slide = document.createElement("div");
  slide.classList.add("slide");
  slide.innerHTML = `<img src="${src}" alt="">`;
  slidesContainer.appendChild(slide);
});


IMAGES.forEach((src, index) => {
  const thumb = document.createElement("img");
  thumb.src = src;
  thumb.classList.add("thumbnail");
  if (index === 0) thumb.classList.add("active");
  thumb.addEventListener("click", () => goToSlide(index));
  thumbnailsContainer.appendChild(thumb);
});

const thumbnails = document.querySelectorAll(".thumbnail");

function goToSlide(index) {
  currentIndex = (index + IMAGES.length) % IMAGES.length;
  slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
  updateActiveThumbnail();
}

function updateActiveThumbnail() {
  thumbnails.forEach((thumb, i) => {
    thumb.classList.toggle("active", i === currentIndex);
  });
}


document.querySelector(".prev").addEventListener("click", () => {
  goToSlide(currentIndex - 1);
});
document.querySelector(".next").addEventListener("click", () => {
  goToSlide(currentIndex + 1);
});
