// ---- 1. Find the parts of the slider on the page ----
const sliderWindow = document.querySelector(".slider-window");
const track = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".slider-dot");
const prevButton = document.querySelector(".slider-arrow.prev");
const nextButton = document.querySelector(".slider-arrow.next");

// ---- 2. Settings and memory ----
const SECONDS_PER_SLIDE = 5;   // change this to make it faster or slower
let currentSlide = 0;          // which slide is showing (0 = the first one)
let timer = null;              // remembers the auto-play timer so we can stop it
let mouseIsOver = false;       // pause while the user is pointing at the slider


// ---- 3. Show a slide ----
function showSlide(number) {
  // Wrap around: past the last slide goes back to the first, and the reverse
  if (number >= slides.length) {
    number = 0;
  }
  if (number < 0) {
    number = slides.length - 1;
  }

  currentSlide = number;

  // Move the track left. Slide 2 means move 100%, slide 3 means move 200%, etc.
  track.style.transform = "translateX(-" + (currentSlide * 100) + "%)";

  // Fill in the right dot and empty the others
  dots.forEach(function (dot, index) {
    if (index === currentSlide) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}


// ---- 4. Auto-play ----
function startAutoPlay() {
  clearInterval(timer);  // stop any old timer first so two never run at once

  if (!mouseIsOver) {
    timer = setInterval(function () {
      showSlide(currentSlide + 1);
    }, SECONDS_PER_SLIDE * 1000);   // setInterval counts in milliseconds
  }
}


// ---- 5. Make the buttons work ----
// After a click we restart the timer, so the slide the user picked
// gets a full 5 seconds instead of switching right away.

nextButton.addEventListener("click", function () {
  showSlide(currentSlide + 1);
  startAutoPlay();
});

prevButton.addEventListener("click", function () {
  showSlide(currentSlide - 1);
  startAutoPlay();
});

dots.forEach(function (dot, index) {
  dot.addEventListener("click", function () {
    showSlide(index);
    startAutoPlay();
  });
});


// ---- 6. Pause while the mouse is over the slider ----
sliderWindow.addEventListener("mouseenter", function () {
  mouseIsOver = true;
  clearInterval(timer);
});

sliderWindow.addEventListener("mouseleave", function () {
  mouseIsOver = false;
  startAutoPlay();
});


// ---- 7. Start everything when the page loads ----
showSlide(0);
startAutoPlay();