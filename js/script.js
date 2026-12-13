// Лаба №6
// Задание №1
const name = "Арсений";
const profession = "Студент";
const city = "Бишкек";

let age = 18;
let isStudent = true;

document.querySelector('#profile-name').textContent = name;
document.querySelector('#profile-profession').textContent = profession;
document.querySelector('#profile-city').textContent = city;
document.querySelector('#profile-description').textContent = "Мне " + age + " лет. Студент: " + isStudent;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);

// Задание №2
const completedProjects = 5;
const newProjects = 2;
const monthsLearning = 7;

const totalProjects = completedProjects + newProjects;
const remainingProjects = 12 - totalProjects;
const learningDays = monthsLearning * 30;
const averageProjects = totalProjects / monthsLearning;
const remainder = totalProjects % 2;

console.log("Всего проектов:", totalProjects);
console.log("До цели осталось:", remainingProjects);
console.log("Дней обучения:", learningDays);
console.log("Среднее количество проектов за месяц:", averageProjects);
console.log("Остаток от деления:", remainder);

document.querySelector('#projects-total').textContent = "Всего проектов: " + totalProjects;
document.querySelector('#projects-average').textContent = "Среднее за месяц: " + averageProjects;
document.querySelector('#projects-remaining').textContent = "До цели осталось: " + remainingProjects;
document.querySelector('#remainder').textContent = "Остаток от деления: " + remainder;

let projects = 5;

console.log("Начальное значение:", projects);

projects += 2;
console.log("После += 2:", projects);

projects -= 1;
console.log("После -= 1:", projects);

projects++;
console.log("После ++:", projects);

projects--;
console.log("После --:", projects);

// Задание №3
const project = "Growing Landing";

console.log("Длина имени:", name.length);

console.log("Название проекта:", project.toUpperCase());

console.log("Профессия:", profession.toLowerCase());

const sentence1 = "Меня зовут " + name + ".";

const sentence2 = `Я — ${name}, моя профессия: ${profession}.`;

console.log("Конкатенация:", sentence1);
console.log("Шаблонная строка:", sentence2);

document.querySelector('#sentence-one').textContent = sentence1;
document.querySelector('#sentence-two').textContent = sentence2;

const element = document.querySelector('#change-text');

console.log("Текст до изменения:", element.textContent);

element.textContent = profession;

// Задание №4
// Проверка на тип данных
console.log("typeof имени:", typeof name);
console.log("typeof возраста:", typeof age);
console.log("typeof статуса:", typeof isStudent);
// Сложение строк и чисел
console.log('"5" + 2:', "5" + 2);
console.log('Number("5") + 2:', Number("5") + 2);
// NaN - Not a Number: невозможно преобразовать в число
console.log('Number("Тест"):', Number("Тест"));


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

// Вывод данных через квадратные скобки
console.log(developer["name"]);
console.log(developer["contacts"]["city"]);
// Без кавычек - JS ищет ключ внутри объекта с названием значения переменной
// С кавычками - JS ищет ключ внутри объекта с указанным названием


// Задания 6-10
console.log(developer.position);

// Изменение имеющихся ключей
developer["position"] = "JavaScript Developer";
developer["projectCount"] += 1;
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