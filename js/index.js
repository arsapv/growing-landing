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