const slider = document.querySelector('#slider');
const btnNext = document.querySelector('#next');
const btnPrev = document.querySelector('#prev');
const dots = [...document.querySelectorAll('.dot')];
const slide = document.querySelector('.slide');
const gallery = document.querySelector('#gallery');
const slides = [...document.querySelectorAll('.slide')];
const threshold = 40;

let currentIndex = 0;
let isDragging = false;
let startX = 0;
let currentX = 0;

updateSlider();

// slides.forEach((img) => {
//     img.addEventListener('dragstart', (e) => e.preventDefault());
//   });

btnPrev.addEventListener('click', goPrev);
btnNext.addEventListener('click', goNext);


function updateSlider() {
    slides.forEach((s) => s.classList.remove('active'));
    const slide = slides[currentIndex];
    slide.classList.add('active');

    const sliderCenter = slider.clientWidth / 2;
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
    const step = sliderCenter - slideCenter;

    gallery.style.transform = `translateX(${step}px)`;
    updateDots()
}

function goNext() {
    currentIndex = Math.min(currentIndex + 1, slides.length - 1);
    updateSlider();
}

function goPrev() {
    currentIndex = Math.max(currentIndex - 1, 0);
    updateSlider();
}

function updateDots() {
    dots.forEach((d) => d.classList.remove('active'));
    dots[currentIndex].classList.add('active');
}

slides.forEach((img) => {
    img.addEventListener('dragstart', (e) => e.preventDefault());
  });
  
slider.addEventListener('mousedown', (event) => {
    const activeSlide = event.target.closest('.slide.active');
    if (!activeSlide) return;
    isDragging = true;
    startX = event.clientX;
    currentX = event.clientX;
  });
  

slider.addEventListener('mousemove', (event) => {
    if(!isDragging) return;
    currentX = event.clientX;
})

function stopDrag() {
    if(!isDragging) return;
    isDragging = false;

    const delta = currentX - startX;

    if(delta <= -threshold) {
        goNext()
    } else if (delta >= threshold) {
        goPrev();
    }
}

slider.addEventListener('mouseup', stopDrag);