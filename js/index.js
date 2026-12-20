// Лаба №8
// Задание №1-5
// name
// position
// age
// projectCount
// monthsLearning
// isAvailable

const developer = {
    name: "Арсений",
    position: "Начинающий разработчик",
    age: 18,
    projectCount: 5,
    monthsLearning: 8,
    isAvailable: true,

    contacts: {
        email: "email@example.com",
        phone: "+996 123 456 789",
        city: "Бишкек"
    }
};

console.log(developer.name);
console.log(developer.position);

// Проверка типа данных
console.log(typeof developer.name);
console.log(typeof developer.age);
console.log(typeof developer.projectCount);
console.log(typeof developer.isAvailable);

// string - name является строкой
// number - age и projectCount имеют числовое значение
// boolean - isAvailable имеет значение true

// Вывод контактов
console.log(developer.contacts.email);
console.log(developer.contacts.phone);
console.log(developer.contacts.city);

console.log(developer.name)

// Вывод данных через квадратные скобки
console.log(developer["name"]);
console.log(developer["contacts"]["city"]);
// Без кавычек - JS ищет ключ внутри объекта с названием значения переменной
// С кавычками - JS ищет ключ внутри объекта с указанным названием


// Задания 6-10
console.log(developer.position);

// Изменение имеющихся ключей
developer["position"] = "JavaScript Developer";
developer["projectCount"]++;
developer["monthsLearning"] += 2;

console.log(developer.position);
console.log(developer.projectCount);
console.log(developer.monthsLearning);

// Добавление новых ключей
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";

console.log(developer.status);
console.log(developer.contacts.telegram);

// Проверка через оператор in
console.log("name" in developer);
console.log("portfolioUrl" in developer);
console.log("contacts" in developer);
console.log("email" in developer.contacts);

// Сравнение undefined и null
developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("middleName" in developer);
console.log("telegram" in developer.contacts);

console.log(developer.middleName === undefined);
console.log(developer.contacts.telegram === null);

// Удаление ключа
developer.tempNote = "Текст";

console.log("tempNote" in developer);

delete developer.tempNote;

console.log("tempNote" in developer);
console.log(developer.tempNote);


// Задания 11-15
// Добавление имени в .hero
document.querySelector("#developer-name").textContent =
    "Привет! Я " + developer.name + " 👋";

// Добавление профессии в .hero
document.querySelector("#developer-position").textContent =
developer.position;

// Добавление города и email в about-panel
document.querySelector("#developer-city").textContent =
    "Город: " + developer.contacts.city;

document.querySelector("#developer-email").textContent =
    "Email: " + developer.contacts.email;

// Добавление статистики
document.querySelector("#stat-projects").textContent =
    developer.projectCount;

document.querySelector("#stat-experience").textContent =
    developer.monthsLearning;

// Проверка статуса через is/else
if (developer.isAvailable === true) {
    document.querySelector("#developer-availability").textContent =
        "Открыт к новым проектам";
} else {
    document.querySelector("#developer-availability").textContent =
        "Сейчас не принимаю проекты";
}


// Лаба №9
// Часть 1: Задания 1-5:
// Динамически через JS выводятся:
// - имя и профессия в блоке hero;
// - город и email в блоке about;
// - количество проектов и месяцев обучения в блоке statistics;
// - статус доступности разработчика.

// Статически в HTML пока находятся:
// - карточки услуг в блоке services;
// - остальные текстовые описания и элементы сайта.

// Создание массива в объекте
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];

// Вывод массива и его элементов
console.log(developer.skills);
console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length - 1]);

// Замена навыка
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Навык до замены: " + oldSkill);
console.log("Навык после замены: " + developer.skills[2]);

developer.skills[2] = oldSkill;

// Вывод длины массива на страницу
document.querySelector("#skills-count").textContent =
    developer.skills.length + " навыков:";

// Часть 2: Задания 6-10:
// Добавление нового навыка
developer.skills.push("React");
console.log("Длина массива после добавления навыка: " +
    developer.skills.length
);
console.log("Новый элемент массива: " +
    developer.skills[developer.skills.length - 1]
);

// Удаление навыка
const removedSkill = developer.skills.pop();
console.log("Навык был удалён: " + removedSkill);

document.querySelector("#skills-count").textContent =
    developer.skills.length + " навыков:";

// Вывод элементов и длины массива через циклы
console.log("Результат цикла for:");
for (let i = 0; i < developer.skills.length; i++) {
    console.log(i + ": " + 
        developer.skills[i]
    );
}

console.log("Результат цикла while:");
let i = 0;
while (i < developer.skills.length) {
    console.log(i + ": " + 
        developer.skills[i]
    );
    i++;
}

console.log("Результат цикла for ... of:");
for (const skill of developer.skills) {
    console.log(skill);
}

// Динамический вывод навыков на страницу
const skillsList = document.querySelector("#skills-list");

for (let i = 0; i < developer.skills.length; i++) {
    const span = document.createElement("span");
    span.textContent = developer.skills[i];
    skillsList.appendChild(span);
}
skillsList.classList.add('pill-row');

// Часть 3: Задания 11-13:
// Добавление массива объектов
developer.services = [
    {
        icon: "◈",
        value: "landing",
        title: "Лендинги",
        description: "Современные одностраничные сайты с понятной структурой."
    },
    {
        icon: "▦",
        value: "responsive",
        title: "Адаптивная вёрстка",
        description: "Аккуратные интерфейсы для телефона, планшета и компьютера."
    },
    {
        icon: "⌘",
        value: "interactive",
        title: "Интерактивность",
        description: "Кнопки, формы и динамические элементы — скоро на JavaScript."
    }
];

console.log(developer.services[0].title);
console.log(developer.services.length);

// Добавление 4 карточки в массив
/*
developer.services.push(
    { icon: "⚙",
        title: "Веб-приложения",
        description: "Разработка интерактивных веб-приложений." }  
);
*/

// Создание карточек и вывод на страницу
const servicesList = document.querySelector("#services-list");
for (let i = 0; i < developer.services.length; i++) {
    const card = document.createElement("article");
    card.classList.add("service-card");
    
    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = developer.services[i].icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(i + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = developer.services[i].title;

    const desc = document.createElement("p");
    desc.textContent = developer.services[i].description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(arrow);

    servicesList.appendChild(card);
}


// Лаба №10
// Задание №1: Вызов sayHello() два раза:
console.log("Лабораторная работа №10:");
console.log("Функция sayHello:")
function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// Задание №2: Вызов функции с параметром и аргументом:
console.log("Функция greet:")
function greet(name) {
    console.log("Привет, " + name + "!");
}
greet("Айбек");
greet("Алина");

//  Задание №3: Несколько параметров функции:
console.log("Функция с двумя параметрами:");
function calculateTotal(price, quantity) {
    return price * quantity;
}
const total = calculateTotal(500, 3);
console.log(total);

// Задание №4: Возврат и расчёт значения скидки:
console.log("Сумма с учётом скидки:");
function calculateDiscount(price, percent) {
    return price * (1 - percent / 100);
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);

// Задание №5: Разница между console.log() и return:
function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
console.log("Без return:");
const printNum = printNumber();
console.log(printNum);

console.log("С return:");
const retNum = returnNumber();
console.log(retNum);

// Задание №6: Область видимости:
function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError

// Задание №7: Function Expression:
const getProjectCount = function() {
    return developer.projectCount;
}
console.log(getProjectCount());

// Задание №8: Arrow Function:
const getExperience = () => developer.monthsLearning;
console.log(getExperience());

// Задание №9: Сравнение трёх способов:
function first() {
    return "JavaScript";
} 
const second = function() {
    return "JavaScript";
}
const third = () => "JavaScript";
console.log(first(), second(), third());

// Задание №10: Массив как аргумент:
function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}
showSkills (developer.skills);

// Задание №11: Создание DOM элемента:
function createSkillTag(skill) {
    const span = document.createElement("span");
    span.textContent = skill;
    return span;
}

// Задание №12: Вывод элементов на страницу:
function renderSkills(skills) {
    const skillsList = document.querySelector("#skills-list");
    skillsList.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        const span = createSkillTag(skills[i]);
        skillsList.appendChild(span);
    }
    skillsList.classList.add('pill-row');
}
renderSkills(developer.skills);

// Задание №13: Создание карточки услуги:
function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add('service-card');

    const icon = document.createElement("span");
    icon.classList.add('service-icon');
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add('card-number');
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const desc = document.createElement("p");
    desc.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add('card-arrow');
    arrow.textContent = "↗";

    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("service-order-btn");
    orderBtn.dataset.service = service.value;
    orderBtn.textContent = "Заказать ↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(arrow);
    card.appendChild(orderBtn);

    return card;
}

// Задание №14: Вывод карточек на страницу:
function renderServices(services) {
    const servicesList = document.querySelector("#services-list");
    servicesList.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        const card = createServiceCard (services[i], i);
        servicesList.appendChild(card);
    }
}

// Задание №15: Добавление новой карточки:
developer.services.push({
    icon: "⚙",
    value: "webapp",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});

// Проверка изменения названия карточки:
// developer.services[0].title = "Разработка игр";

renderServices (developer.services);


// Лаба №11
// Задание №2: Кнопка темы
const themeBtn = document.querySelector("#theme-toggle");
console.log(themeBtn);

// Обновлено в Лабе №14 (Задание №3: Сохранение темы)
function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeBtn.textContent = dark ? "☀" : "☾";
    themeBtn.setAttribute(
        "aria-label",
        dark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
    );
    themeBtn.setAttribute("aria-pressed", String(dark));
}

applyTheme(localStorage.getItem("theme") === "dark");

themeBtn.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
});

// Задание №6, 8-10: Готовый FAQ-аккордеон
const questions = document.querySelectorAll(".faq-question");
console.log("Количество вопросов:", questions.length);

for (const btn of questions) {
    console.log(btn.textContent.trim());

    btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.contains("active");
        for (const other of questions) {
            const otherItem = other.closest(".faq-item");
            otherItem.classList.remove("active");
            other.setAttribute("aria-expanded", "false");
            other.querySelector(".icon").textContent = "＋";
        }
        if (!isOpen) {
            item.classList.add("active");
            btn.setAttribute("aria-expanded", "true");
            btn.querySelector(".icon").textContent = "−";
        }
    });
}

// Задание №11: Массив учебных отзывов
const reviews = [
    { text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
        author: "Алина М.",
        rating: 5
    },
    { text: "«Удобная структура проекта: светлая и тёмная темы переключаются очень плавно.»",
        author: "Тимур К.",
        rating: 4
    },
    { text: "«Понятный код и рабочий FAQ-аккордеон — хороший пример практики на JavaScript.»",
        author: "Айгерим Т.",
        rating: 5
    }
];

let currentIndex = 0;
console.log("Текущий отзыв:", reviews[currentIndex]);

// Задание №12: Функция renderSlide()
const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");

function renderSlide() {
    const review = reviews[currentIndex];

    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;

    reviewStars.textContent =
        "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");

    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, "0") +
        " / " +
        String(reviews.length).padStart(2, "0");
}

// Лаба №14 — Задания №9–10: Автоматический слайдер и управление таймером
const slider = document.querySelector("#reviews");
let intervalId = null;

function startSlider() {
    if (intervalId !== null) return;
    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

slider.addEventListener("mouseenter", stopSlider);
slider.addEventListener("mouseleave", startSlider);

startSlider();

// Задание №13: Функция nextSlide()
function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

// Задание №14: Функция prevSlide()
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

// Задание №15: Подключение кнопок слайдера и первый рендер
const prevBtn = document.querySelector("#prev-review");
const nextBtn = document.querySelector("#next-review");

prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);

renderSlide();

// Лаба №12
// Задание №1: Массив проектов
const projects = [
    // ЛЕНДИНГИ
    {
        id: 1,
        title: "Travel Agency",
        description: "Сайт туристического агентства с описанием путешествий.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2025,
        image: "images/projects/travel.jpg"
    },
    {
        id: 2,
        title: "Coffee House",
        description: "Лендинг кофейни с меню и информацией о заведении.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "images/projects/coffee.jpg"
    },
    {
        id: 3,
        title: "Fitness Club",
        description: "Сайт спортивного клуба с расписанием тренировок.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2026,
        image: "images/projects/fitness.jpg"
    },
    {
        id: 4,
        title: "Restaurant Website",
        description: "Сайт ресторана - меню и информация.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2025,
        image: "images/projects/restaurant.jpg"
    },

    // ИНТЕРНЕТ-МАГАЗИНЫ
    {
        id: 5,
        title: "Tech Store",
        description: "Интернет-магазин электроники и компьютерной техники.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/projects/tech.jpg"
    },
    {
        id: 6,
        title: "Sneaker Shop",
        description: "Магазин спортивной обуви с каталогом товаров.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "images/projects/sneakers.jpg"
    },
    {
        id: 7,
        title: "Book Market",
        description: "Онлайн-магазин книг разных жанров.",
        category: "shop",
        technologies: ["HTML", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "images/projects/books.jpg"
    },
    {
        id: 8,
        title: "Furniture Store",
        description: "Онлайн-магазин современной мебели.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2025,
        image: "images/projects/furniture.jpg"
    },

    // ПРИЛОЖЕНИЯ
    {
        id: 9,
        title: "Task Manager",
        description: "Приложение для управления задачами и планирования.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "images/projects/tasks.jpg"
    },
    {
        id: 10,
        title: "Weather App",
        description: "Приложение для просмотра прогноза погоды.",
        category: "app",
        technologies: ["HTML", "CSS", "React"],
        rating: 4,
        year: 2025,
        image: "images/projects/weather.jpg"
    },
    {
        id: 11,
        title: "Music Player",
        description: "Музыкальный плеер с управлением воспроизведением.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2024,
        image: "images/projects/music.jpg"
    },
    {
        id: 12,
        title: "Calculator",
        description: "Простое приложение для математических вычислений.",
        category: "app",
        technologies: ["HTML", "JavaScript", "React"],
        rating: 3,
        year: 2023,
        image: "images/projects/calculator.jpg"
    }
];

// Задание №4: Массив названий проектов
const projectTitles = projects.map((project) => project.title);
console.log("Названия проектов:", projectTitles);
// console.log("Длина совпадает:", projectTitles.length === projects.length);


// Задание №5: Поиск проекта по ID
const foundProject = projects.find((project) => project.id === 3);
console.log("Найденный проект (id = 3):", foundProject);

const missingProject = projects.find((project) => project.id === 999);
console.log("Отсутствующий проект (id = 999):", missingProject);

// Нельзя сразу писать missingProject.title, потому что при отсутствии ID find() возвращает undefined
if (missingProject) {
    console.log("Название:", missingProject.title);
} else {
    console.log("Проект с таким ID не найден");
}


// Задание №6: Проверка технологии
const hasReact = projects.some((project) => project.technologies.includes("React"));
console.log("Есть ли проекты с React:", hasReact); // true

const hasPython = projects.some((project) => project.technologies.includes("Python"));
console.log("Есть ли проекты с Python:", hasPython); // false

// Лаба №14 — Задание №7: Избранные проекты
let favorites = JSON.parse(localStorage.getItem("favorites") ?? "[]");

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateProjects();
}

// Лаба №14 — Задание №8: Фильтрация избранного
let onlyFavorites = false;
const favFilterBtn = document.querySelector("#favorites-filter");
const favCountEl = document.querySelector("#favorites-count");

function updateFavoritesCount() {
    favCountEl.textContent = favorites.length;
}

function filterFavorites(items) {
    return onlyFavorites
        ? items.filter((p) => favorites.includes(p.id))
        : items;
}

favFilterBtn.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    favFilterBtn.classList.toggle("active", onlyFavorites);
    favFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
    limit = 4;
    updateProjects();
});

// Задание №7: Создание карточки проекта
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

    card.appendChild(image);
    card.appendChild(content);

    const isFav = favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-btn");
    heart.classList.toggle("active", isFav);
    heart.textContent = isFav ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFav));
    heart.setAttribute("aria-label", "Избранное");
    heart.addEventListener("click", () => toggleFavorite(project.id));

    card.appendChild(heart);

    return card;
}


// Задание №8: Динамический вывод карточек
const projectsList = document.querySelector("#projects-list");

function renderProjects(list, limit = 4) {
    projectsList.textContent = "";

    list.slice(0, limit).forEach((project) => {
        const card = createProjectCard(project);
        projectsList.appendChild(card);
    });
}

// Промежуточная проверка Задания №8 (повторный вызов не дублирует карточки):
// renderProjects(projects);
// renderProjects(projects, 6);


// Задание №9: Фильтрация по категории
const categoryButtons = document.querySelectorAll(".category");

function filterProjects(list, category = "all") {
    if (category === "all") {
        return list;
    }
    return list.filter((project) => project.category === category);
}

// Промежуточная проверка Задания №9:
// console.log("Только магазины:", filterProjects(projects, "shop"));
// categoryButtons.forEach((button) => {
//     button.addEventListener("click", () => {
//         categoryButtons.forEach((btn) => btn.classList.remove("active"));
//         button.classList.add("active");
//         renderProjects(filterProjects(projects, button.dataset.category));
//     });
// });


// Задание №10: Фильтрация по технологии
const techSelect = document.querySelector("#tech");

function filterByTechnology(list, technology = "all") {
    if (technology === "all") {
        return list;
    }
    return list.filter((project) => project.technologies.includes(technology));
}

// Промежуточная проверка Задания №10:
// console.log("Проекты с React:", filterByTechnology(projects, "React"));
// techSelect.addEventListener("change", () => {
//     renderProjects(filterByTechnology(projects, techSelect.value));
// });


// Задание №11: Сортировка проектов
const sortSelect = document.querySelector("#sort");

function sortProjects(list, sortBy = "default") {
    const copy = [...list];

    if (sortBy === "title-asc") {
        copy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "title-desc") {
        copy.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === "rating") {
        copy.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "year") {
        copy.sort((a, b) => b.year - a.year);
    }

    return copy;
}

// Промежуточная проверка Задания №11:
// sortSelect.addEventListener("change", () => {
//     renderProjects(sortProjects(projects, sortSelect.value));
// });

// Состояния для заданий 12-15:
let limit = 4;
let category = "all";
let technology = "all";
let sortBy = "default";
let query = "";

// Задание №12: Счётчик проектов
const countElement = document.querySelector("#count");

function updateCounter(count) {
    const shown = Math.min(count, limit);
    countElement.textContent =
        `Найдено проектов: ${count} из ${projects.length} (показано: ${shown})`;
}

// Промежуточная проверка Задания №12:
// updateCounter(12); // 4
// updateCounter(2);  // 2
// updateCounter(0);  // 0


// Задание №13: Кнопка «Показать ещё»
const showMoreBtn = document.querySelector("#show-more");

function showMore() {
    limit += 4;
    updateProjects();
}


// Задание №14: Empty State и скрытие кнопки
const emptyState = document.querySelector("#empty-state");

function updateEmptyState(list) {
    emptyState.classList.toggle("hidden", list.length > 0);
    showMoreBtn.classList.toggle("hidden", limit >= list.length);
}

// Промежуточная проверка Задания №14:
// updateEmptyState([]);


// Задание №15: Единое состояние и обновление интерфейса
function updateProjects() {
    const searched = searchProjects(projects, query);
    const filteredByCategory = filterProjects(searched, category);
    const filteredByTech = filterByTechnology(filteredByCategory, technology);
    const filteredByFav = filterFavorites(filteredByTech);
    const sorted = sortProjects(filteredByFav, sortBy);

    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
    updateFavoritesCount();
}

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

showMoreBtn.addEventListener("click", showMore);


// Лаба №13
// Задания №3-5: Единое обновление проектов:
const searchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search");

function searchProjects(list, query = "") {
    const normalizedQuery = query.trim().toLowerCase();
    return list.filter((project) =>
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery) ||
        project.technologies.some((tech) =>
            tech.toLowerCase().includes(normalizedQuery)
        )
    );
}

// Лаба №14 — Задание №11: Debounce для поиска
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

const delayedUpdate = debounce(updateProjects, 300);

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

// Лаба №14 — Задание №4: Сохранение и восстановление фильтров
function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({
        category,
        technology,
        sortBy
    }));
}

const savedFilters = JSON.parse(localStorage.getItem("filters") ?? "{}");
category = savedFilters.category ?? category;
technology = savedFilters.technology ?? technology;
sortBy = savedFilters.sortBy ?? sortBy;

categoryButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
});
techSelect.value = technology;
sortSelect.value = sortBy;

updateProjects();

// Задание №7: Получение данных:
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceSelect = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreementInput = document.querySelector("#contact-agreement");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreementError = document.querySelector("#agreement-error");
const messageCounter = document.querySelector("#message-counter");

// Задание №13: Общая валидация:
function clearFormState() {
    const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementInput];
    const errors = [nameError, emailError, phoneError, serviceError, messageError, agreementError];

    fields.forEach((field) => {
        field.classList.remove("valid", "invalid");
        field.removeAttribute("aria-invalid");
    });

    errors.forEach((error) => {
        error.textContent = "";
    });

    messageCounter.textContent = "0 / 500";
}

// Лаба №14 — Задания №13–14: Асинхронная форма и состояния интерфейса
let sending = false;
const formStatus = document.querySelector("#form-status");
const spinner = formStatus.querySelector(".spinner");
const statusText = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

function setState(type, message = "") {
    formStatus.classList.remove("loading", "success", "error");
    formStatus.classList.add(type);
    formStatus.hidden = false;
    spinner.hidden = type !== "loading";
    statusText.textContent = message;
    sendBtn.disabled = type === "loading";
}

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;

    const checks = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validateService(),
        validateMessage(),
        validateAgreement()
    ];

    if (!checks.every(Boolean)) {
        setState("error", "Исправьте ошибки в форме перед отправкой.");
        return;
    }

    const data = Object.fromEntries(new FormData(contactForm));
    console.log("Данные формы:", data);

    sending = true;
    setState("loading", "Отправляем...");

    try {
        const result = await sendForm(Math.random() > 0.3);
        contactForm.reset();
        clearFormState();
        updateMessageCounter();
        localStorage.removeItem("draft");
        setState("success", result);
    } catch (err) {
        setState("error", err.message);
    } finally {
        sending = false;
        sendBtn.disabled = false;
    }
});

// Задание №8: Валидация имени:
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;

function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

function validateName() {
    const value = nameInput.value.trim();
    const isLengthValid = value.length >= 2 && value.length <= 50;
    const isFormatValid = nameRe.test(value);

    if (!isLengthValid) {
        return showResult(nameInput, nameError, "Имя должно содержать от 2 до 50 символов");
    }
    if (!isFormatValid) {
        return showResult(nameInput, nameError, "Используйте только буквы, пробел или дефис");
    }
    return showResult(nameInput, nameError, "");
}

// Задание №9: Валидация почты:
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError, valid ? "" : "Введите корректный email");
}

// Задание №10: Валидация телефона:
const phoneRe = /^\+996\d{9}$/;

function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(phone);
    return showResult(
        phoneInput,
        phoneError,
        valid ? "" : "Введите номер в формате +996 (XXX) XXX-XXX"
    );
}

// Задание №11: Маска телефона:
function formatKyrgyzPhone(digits) {
    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

function extractNationalDigits(rawValue) {
    const allDigits = rawValue.replace(/\D/g, "");
    if (
        rawValue.trim().startsWith("+996") ||
        (allDigits.startsWith("996") && allDigits.length > 9)
    ) {
        return allDigits.slice(3, 12);
    }
    return allDigits.slice(0, 9);
}

phoneInput.addEventListener("keydown", (event) => {
    if (event.key !== "Backspace") return;

    const start = phoneInput.selectionStart;
    const end = phoneInput.selectionEnd;
    if (start !== end || start === null || start === 0) return;

    const currentValue = phoneInput.value;
    const charBefore = currentValue[start - 1];

    if (/\D/.test(charBefore)) {
        event.preventDefault();
        if (start <= 6) {
            if (extractNationalDigits(currentValue).length === 0) {
                phoneInput.value = "";
            }
            return;
        }
        const digitsBefore = extractNationalDigits(currentValue.slice(0, start));
        const digitsAfter = currentValue.slice(start).replace(/\D/g, "");
        const updatedDigits = (digitsBefore.slice(0, -1) + digitsAfter).slice(0, 9);
        phoneInput.value = formatKyrgyzPhone(updatedDigits);
    }
});

phoneInput.addEventListener("input", () => {
    const digits = extractNationalDigits(phoneInput.value);
    phoneInput.value = formatKyrgyzPhone(digits);
});

// Задание №12: Остальные поля:
function validateService() {
    const valid = serviceSelect.value !== "";
    return showResult(serviceSelect, serviceError, valid ? "" : "Выберите услугу из списка");
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    const valid = length >= 10 && length <= 500;
    return showResult(
        messageInput,
        messageError,
        valid ? "" : "Сообщение должно содержать от 10 до 500 символов"
    );
}

function validateAgreement() {
    const valid = agreementInput.checked;
    return showResult(
        agreementInput,
        agreementError,
        valid ? "" : "Подтвердите согласие на обработку данных"
    );
}

// Лаба №14 — Задание №5: Сохранение черновика сообщения
function updateMessageCounter() {
    messageCounter.textContent = `${messageInput.value.length} / 500`;
}

messageInput.value = localStorage.getItem("draft") ?? "";
updateMessageCounter();

messageInput.addEventListener("input", () => {
    updateMessageCounter();
    localStorage.setItem("draft", messageInput.value);
});

// Задание №14: Связь услуг с формой:
document.querySelector("#services-list").addEventListener("click", (event) => {
    const orderButton = event.target.closest(".service-order-btn");
    if (!orderButton) return;

    serviceSelect.value = orderButton.dataset.service;
    validateService();
    contactForm.scrollIntoView({ behavior: "smooth" });
    nameInput.focus({ preventScroll: true });
});

// Лаба №14
// Задание №1: Работа с JSON
console.log('Лабораторная работа №14:');
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);

console.log('Тип после stringify:', typeof jsonProjects);
console.log('Длина после parse:', restoredProjects.length);

// Задание №6: Счётчик загрузок вкладки (sessionStorage)
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));

const visitsCounter = document.querySelector("#session-visits");
visitsCounter.textContent = `Загрузок вкладки: ${visits}`;

// Задание №12: Имитация отправки формы (Promise)
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve("Заявка принята!");
            } else {
                reject(new Error("Ошибка отправки"));
            }
        }, 2000);
    });
}