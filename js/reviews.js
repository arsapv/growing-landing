let reviews = [];
let currentIndex = 0;
let intervalId = null;

const slider = document.querySelector("#reviews");
const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");
const prevBtn = document.querySelector("#prev-review");
const nextBtn = document.querySelector("#next-review");

function renderSlide() {
    if (reviews.length === 0) {
        reviewText.textContent = "Отзывов пока нет.";
        reviewAuthor.textContent = "";
        reviewStars.textContent = "";
        reviewCounter.textContent = "00 / 00";
        return;
    }

    const review = reviews[currentIndex];
    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");
    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

function nextSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

function startSlider() {
    if (intervalId !== null || reviews.length <= 1) return;
    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);
slider.addEventListener("mouseenter", stopSlider);
slider.addEventListener("mouseleave", startSlider);

export function setReviews(data) {
    stopSlider();
    reviews = Array.isArray(data) ? data : [];
    currentIndex = 0;
    renderSlide();
    if (reviews.length > 0) {
        startSlider();
    }
}