const btnHamburger = document.querySelector(".hamburger");
const menuPanel = document.querySelector(".menu-panel");
const menuLinks = document.querySelectorAll(".menu-panel a");
const frameImage = document.querySelector("#frame");
const images = ["11.jpg", "22.jpg", "33.jpg", "44.jpg", "55.jpg", "66.jpg"];

let currentImageIndex = 0;

frameImage.addEventListener("click", () => {
  currentImageIndex = (currentImageIndex + 1) % images.length;
  frameImage.src = "images/" + images[currentImageIndex];
});

btnHamburger.addEventListener("click", () => {
  menuPanel.classList.toggle("active");
});


document.addEventListener("click", (event) => {
  if (!menuPanel.contains(event.target) && !btnHamburger.contains(event.target)) {
    menuPanel.classList.remove("active");
  }
});


menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuPanel.classList.remove("active");
  });
});

document.addEventListener("mousemove", () => {
  const randomIndex = Math.floor(Math.random() * menuLinks.length);
  menuLinks.forEach((link, index) => {
    if (index === randomIndex) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});