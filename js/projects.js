let projects = [];
let favorites = JSON.parse(localStorage.getItem("favorites") ?? "[]");
let onlyFavorites = false;
let limit = 4;
let category = "all";
let technology = "all";
let sortBy = "default";
let query = "";

const projectsList = document.querySelector("#projects-list");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const searchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search");
const favFilterBtn = document.querySelector("#favorites-filter");
const favCountEl = document.querySelector("#favorites-count");
const countElement = document.querySelector("#count");
const showMoreBtn = document.querySelector("#show-more");
const emptyState = document.querySelector("#empty-state");

function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({ category, technology, sortBy }));
}

const savedFilters = JSON.parse(localStorage.getItem("filters") ?? "{}");
category = savedFilters.category ?? category;
technology = savedFilters.technology ?? technology;
sortBy = savedFilters.sortBy ?? sortBy;
categoryButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.category === category));
techSelect.value = technology;
sortSelect.value = sortBy;

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateProjects();
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.classList.add("project-image");
    image.src = project.image;
    image.alt = project.title;

    const content = document.createElement("div");
    content.classList.add("project-content");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.classList.add("project-description");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.classList.add("project-tags");
    project.technologies.forEach((tech) => {
        const tag = document.createElement("span");
        tag.classList.add("project-tag");
        tag.textContent = tech;
        tags.appendChild(tag);
    });

    const metaRow = document.createElement("div");
    metaRow.classList.add("project-meta-row");
    const rating = document.createElement("span");
    rating.classList.add("project-rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
    const year = document.createElement("span");
    year.classList.add("project-year");
    year.textContent = project.year;
    metaRow.appendChild(rating);
    metaRow.appendChild(year);

    content.appendChild(title);
    content.appendChild(description);
    content.appendChild(tags);
    content.appendChild(metaRow);

    const isFav = favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-btn");
    heart.classList.toggle("active", isFav);
    heart.textContent = isFav ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFav));
    heart.setAttribute("aria-label", "Избранное");
    heart.addEventListener("click", () => toggleFavorite(project.id));

    card.appendChild(image);
    card.appendChild(content);
    card.appendChild(heart);
    return card;
}

function searchProjects(list, q = "") {
    const nq = q.trim().toLowerCase();
    return list.filter((p) =>
        p.title.toLowerCase().includes(nq) ||
        p.description.toLowerCase().includes(nq) ||
        p.technologies.some((t) => t.toLowerCase().includes(nq))
    );
}

function filterProjects(list, cat = "all") {
    return cat === "all" ? list : list.filter((p) => p.category === cat);
}

function filterByTechnology(list, tech = "all") {
    return tech === "all" ? list : list.filter((p) => p.technologies.includes(tech));
}

function filterFavorites(items) {
    return onlyFavorites ? items.filter((p) => favorites.includes(p.id)) : items;
}

function sortProjects(list, sort = "default") {
    const copy = [...list];
    if (sort === "title-asc") copy.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === "title-desc") copy.sort((a, b) => b.title.localeCompare(a.title));
    else if (sort === "rating") copy.sort((a, b) => b.rating - a.rating);
    else if (sort === "year") copy.sort((a, b) => b.year - a.year);
    return copy;
}

function renderProjects(list, lim = 4) {
    projectsList.replaceChildren();
    list.slice(0, lim).forEach((project) => {
        projectsList.appendChild(createProjectCard(project));
    });
}

function updateCounter(count) {
    const shown = Math.min(count, limit);
    countElement.textContent = `Найдено проектов: ${count} из ${projects.length} (показано: ${shown})`;
}

function updateEmptyState(list) {
    emptyState.classList.toggle("hidden", list.length > 0);
    showMoreBtn.classList.toggle("hidden", limit >= list.length);
}

function updateFavoritesCount() {
    favCountEl.textContent = favorites.length;
}

export function updateProjects() {
    const searched = searchProjects(projects, query);
    const byCategory = filterProjects(searched, category);
    const byTech = filterByTechnology(byCategory, technology);
    const byFav = filterFavorites(byTech);
    const sorted = sortProjects(byFav, sortBy);

    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
    updateFavoritesCount();
}

export function setProjects(data) {
    projects = Array.isArray(data) ? data : [];
    updateProjects();
}

function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

const delayedUpdate = debounce(updateProjects, 300);

categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        categoryButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");
        category = button.dataset.category;
        limit = 4;
        saveFilters();
        updateProjects();
    });
});

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});

favFilterBtn.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    favFilterBtn.classList.toggle("active", onlyFavorites);
    favFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
    limit = 4;
    updateProjects();
});

searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    delayedUpdate();
});

clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
    searchInput.focus();
});

showMoreBtn.addEventListener("click", () => {
    limit += 4;
    updateProjects();
});