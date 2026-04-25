const slider = document.querySelector('#slider');
const btnNext = document.querySelector('#next');
const btnPrev = document.querySelector('#prev');
const dots = [...document.querySelectorAll('.dot')];
const slide = document.querySelector('.slide');
const gallery = document.querySelector('#gallery');
const slides = [...document.querySelectorAll('.slide')];

let currentIndex = 0;
updateSlider();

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