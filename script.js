let slideIndex = 0;
let slideTimer;

function showSlide(number) {
  const slides = document.getElementsByClassName("mySlides");
  const dots = document.getElementsByClassName("dot");
  const track = document.getElementsByClassName("track")[0];

  if (number >= slides.length) {
    slideIndex = 0;
  } else if (number < 0) {
    slideIndex = slides.length - 1;
  } else {
    slideIndex = number;
  }

  track.style.transform = "translateX(-" + (slideIndex * 100) + "%)";

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.toggle("active", i === slideIndex);
  }
}

function changeSlide(amount) {
  showSlide(slideIndex + amount);
  startSlideshow();
}

showSlide(slideIndex);
startSlideshow();