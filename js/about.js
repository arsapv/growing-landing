// Задание №1
const projectsCount = 5;
const experience = 8;

let developerLevel;

if (projectsCount < 0) {
    developerLevel = "Ошибка: неверное количество проектов";
} else if (projectsCount === 0) {
    developerLevel = "Нет проектов";
} else if (projectsCount <= 2) {
    developerLevel = "Новичок";
} else if (projectsCount <= 5) {
    developerLevel = "Начинающий разработчик";
} else if (projectsCount <= 10) {
    developerLevel = "Продвинутый разработчик";
} else {
    developerLevel = "Опытный разработчик";
}

let adultStatus;

if (age >= 18) {
    adultStatus = "Совершеннолетний";
} else {
    adultStatus = "Несовершеннолетний";
}

let juniorStatus;

if (age >= 18 && experience >= 6 && projectsCount >= 3) {
    juniorStatus = "Может претендовать на Junior";
} else {
    juniorStatus = "Пока не может претендовать на Junior";
}

document.querySelector("#developer-level").textContent =
    "Уровень: " + developerLevel;

document.querySelector("#adult-status").textContent =
    "Возрастной статус: " + adultStatus;

document.querySelector("#junior-status").textContent =
    juniorStatus;

// Задание №2
const userRole = "student";
const isRegistered = true;
const basePrice = 10000;

let accessStatus;

if (!isRegistered) {
    accessStatus = "Доступ запрещён: пользователь не зарегистрирован";
} else if (age < 18) {
    accessStatus = "Доступ запрещён: пользователь несовершеннолетний";
} else if (userRole === "student" || userRole === "teacher") {
    accessStatus = "Доступ разрешён";
} else {
    accessStatus = "Доступ запрещён: неподходящая роль";
}

let discountPercent;

if (userRole === "student") {
    discountPercent = 30;
} else if (userRole === "teacher") {
    discountPercent = 20;
} else {
    discountPercent = 0;
}

let discountAmount;
let finalPrice;

if (basePrice < 0) {
    discountAmount = 0;
    finalPrice = "Ошибка: неверная цена";
} else {
    discountAmount = basePrice * discountPercent / 100;
    finalPrice = basePrice - discountAmount;
}

document.querySelector("#access-status").textContent =
    accessStatus;

document.querySelector("#base-price").textContent =
    "Исходная цена: " + basePrice + " сом";

document.querySelector("#discount-percent").textContent =
    "Скидка: " + discountPercent + "%";

document.querySelector("#discount-amount").textContent =
    "Сумма скидки: " + discountAmount + " сом";

document.querySelector("#final-price").textContent =
    "Итоговая стоимость: " + finalPrice + " сом";


// Задание №3
const projectType = document.querySelector("#projectType").value;

let categoryName;
let categoryDescription;
let categoryExample;

switch (projectType) {
    case "web":
        categoryName = "Веб-сайт";
        categoryDescription = "Разработка сайтов и веб-приложений";
        categoryExample = "Интернет-магазин";
        break;

    case "mobile":
        categoryName = "Мобильное приложение";
        categoryDescription = "Создание приложений для смартфонов";
        categoryExample = "Приложение доставки";
        break;

    case "game":
        categoryName = "Игра";
        categoryDescription = "Разработка компьютерных и мобильных игр";
        categoryExample = "2D-платформер";
        break;

    case "design":
        categoryName = "UX/UI дизайн";
        categoryDescription = "Проектирование интерфейсов и внешнего вида приложений";
        categoryExample = "Макет в Figma";
        break;

    case "other":
        categoryName = "Другое";
        categoryDescription = "Проекты, не относящиеся к перечисленным категориям";
        categoryExample = "Собственный проект";
        break;

    default:
        categoryName = "Категория не найдена";
        categoryDescription = "";
        categoryExample = "";
}

document.querySelector("#category-name").textContent =
    "Категория: " + categoryName;

document.querySelector("#category-description").textContent =
    "Описание: " + categoryDescription;

document.querySelector("#category-example").textContent =
    "Пример: " + categoryExample;

// Задание №4

const projectCompleted = true;
const projectStatus = projectCompleted ? "Завершён" : "В разработке";

document.querySelector("#summary-name").textContent =
    "Имя: " + name;

document.querySelector("#summary-age").textContent =
    "Возраст: " + age + " лет. " + adultStatus;

document.querySelector("#summary-projects").textContent =
    "Количество проектов: " + projectsCount;

document.querySelector("#summary-level").textContent =
    "Уровень: " + developerLevel;

document.querySelector("#summary-experience").textContent =
    "Опыт: " + experience + " месяцев";

document.querySelector("#summary-junior").textContent =
    juniorStatus;

document.querySelector("#summary-category").textContent =
    "Категория: " + categoryName;

document.querySelector("#summary-description").textContent =
    "Описание: " + categoryDescription;

document.querySelector("#summary-example").textContent =
    "Пример: " + categoryExample;

document.querySelector("#summary-access").textContent =
    accessStatus;

document.querySelector("#summary-price").textContent =
    "Исходная цена: " + basePrice + " сом";

document.querySelector("#summary-discount").textContent =
    "Скидка: " + discountPercent + "% (" + discountAmount + " сом)";

document.querySelector("#summary-final-price").textContent =
    "Итоговая стоимость: " + finalPrice + " сом";

document.querySelector("#summary-project-status").textContent =
    "Статус проекта: " + projectStatus;