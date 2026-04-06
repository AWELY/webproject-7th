document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".image-slider");
  if (!slider) return;

  const track = slider.querySelector(".image-slider__track");
  const slides = Array.from(track.children);
  const nextButton = slider.querySelector(".image-slider__nav--next");
  const prevButton = slider.querySelector(".image-slider__nav--prev");

  if (slides.length === 0) return;

  const slideWidth = slides[0].getBoundingClientRect().width;
  let currentIndex = 0;

  // Arrange slides next to one another
  const setSlidePosition = (slide, index) => {
    slide.style.right = `${slideWidth * index}px`; // Flipped for RTL
  };
  slides.forEach(setSlidePosition);

  const moveToSlide = (targetIndex) => {
    track.style.transform = `translateX(${targetIndex * slideWidth}px)`; // Flipped for RTL
    currentIndex = targetIndex;
  };

  // When clicking left, move slides to the right
  prevButton.addEventListener("click", () => {
    const prevIndex = currentIndex - 1 < 0 ? slides.length - 1 : currentIndex - 1;
    moveToSlide(prevIndex);
  });

  // When clicking right, move slides to the left
  nextButton.addEventListener("click", () => {
    const nextIndex = currentIndex + 1 >= slides.length ? 0 : currentIndex + 1;
    moveToSlide(nextIndex);
  });
});
