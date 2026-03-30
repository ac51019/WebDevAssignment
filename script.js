const header = document.getElementById("stickyHeader");

window.addEventListener("scroll", () => {
  if (window.scrollY > window.innerHeight * 0.8) {
    header.classList.add("show");
  } else {
    header.classList.remove("show");
  }
});

const track = document.querySelector(".carousel-track");
const images = document.querySelectorAll(".carousel-img");

let index = 0;

document.querySelector(".next").onclick = () => {
  index = (index + 1) % images.length;
  updateCarousel();
};

document.querySelector(".prev").onclick = () => {
  index = (index - 1 + images.length) % images.length;
  updateCarousel();
};

function updateCarousel() {
  const width = images[0].clientWidth + 20;
  track.style.transform = `translateX(-${index * width}px)`;
}

const zoomPreview = document.getElementById("zoomPreview");

images.forEach(img => {
  img.addEventListener("mouseenter", () => {
    zoomPreview.style.display = "block";
    zoomPreview.style.backgroundImage = `url(${img.src})`;
  });

  img.addEventListener("mouseleave", () => {
    zoomPreview.style.display = "none";
  });
});
