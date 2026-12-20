import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

const contentStatus = document.querySelector("#content-status");
const servicesStatus = document.querySelector("#services-status");
const reviewsStatus = document.querySelector("#reviews-status");
const retry = document.querySelector("#retry");

const projectsList = document.querySelector("#projects-list");
const servicesList = document.querySelector("#services-list");
const reviewCard = document.querySelector("#review-card");
const reviewControls = document.querySelector(".review-controls");
const countEl = document.querySelector("#count");
const showMoreBtn = document.querySelector("#show-more");
const emptyState = document.querySelector("#empty-state");

let loading = false;

async function loadContent() {
    return Promise.all([
        loadJSON("projects.json"),
        loadJSON("services.json"),
        loadJSON("reviews.json")
    ]);
}

function showSectionStatus(el, text) {
    el.textContent = text;
    el.hidden = text === "";
}

function showState(type, message = "") {
    if (type === "loading") {
        showSectionStatus(contentStatus, "Загрузка проектов...");
        showSectionStatus(servicesStatus, "Загрузка услуг...");
        showSectionStatus(reviewsStatus, "Загрузка отзывов...");
        retry.hidden = true;
        projectsList.hidden = true;
        servicesList.hidden = true;
        reviewCard.hidden = true;
        reviewControls.hidden = true;
        countEl.hidden = true;
        showMoreBtn.hidden = true;
        emptyState.hidden = true;
        return;
    }

    if (type === "error") {
        showSectionStatus(contentStatus, "Ошибка загрузки: " + message);
        showSectionStatus(servicesStatus, "Ошибка загрузки: " + message);
        showSectionStatus(reviewsStatus, "Ошибка загрузки: " + message);
        retry.hidden = false;
        projectsList.hidden = true;
        servicesList.hidden = true;
        reviewCard.hidden = true;
        reviewControls.hidden = true;
        countEl.hidden = true;
        showMoreBtn.hidden = true;
        emptyState.hidden = true;
        return;
    }

    if (type === "success") {
        showSectionStatus(contentStatus, "");
        showSectionStatus(servicesStatus, "");
        showSectionStatus(reviewsStatus, "");
        retry.hidden = true;
        projectsList.hidden = false;
        servicesList.hidden = false;
        reviewCard.hidden = false;
        reviewControls.hidden = false;
        countEl.hidden = false;
        showMoreBtn.hidden = false;
        emptyState.hidden = false;
    }
}

function renderContent([projects, services, reviews]) {
    setProjects(projects);
    setServices(services);
    setReviews(reviews);
    showState("success");

    if (projects.length === 0) {
        showSectionStatus(contentStatus, "Проекты пока отсутствуют.");
        projectsList.hidden = true;
        countEl.hidden = true;
        showMoreBtn.hidden = true;
    }
    if (services.length === 0) {
        showSectionStatus(servicesStatus, "Услуги пока отсутствуют.");
        servicesList.hidden = true;
    }
    if (reviews.length === 0) {
        showSectionStatus(reviewsStatus, "Отзывов пока нет.");
        reviewCard.hidden = true;
        reviewControls.hidden = true;
    }
}

export async function reload() {
    if (loading) return;
    loading = true;
    retry.disabled = true;
    try {
        showState("loading");
        const data = await loadContent();
        renderContent(data);
    } catch (err) {
        console.error("Ошибка загрузки JSON:", err.message);
        showState("error", err.message);
    } finally {
        loading = false;
        retry.disabled = false;
    }
}

retry.addEventListener("click", reload);