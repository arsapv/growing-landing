import { getSessionNumber, setSessionValue } from "./storage.js";

const developer = {
    name: "Арсений",
    position: "JavaScript Developer",
    projectCount: 6,
    monthsLearning: 10,
    isAvailable: true,
    contacts: {
        email: "email@example.com",
        city: "Бишкек"
    },
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
};

export function initProfile() {
    document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";
    document.querySelector("#developer-position").textContent = developer.position;
    document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
    document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;
    document.querySelector("#stat-projects").textContent = developer.projectCount;
    document.querySelector("#stat-experience").textContent = developer.monthsLearning;
    document.querySelector("#developer-availability").textContent = developer.isAvailable
        ? "Открыт к новым проектам"
        : "Сейчас не принимаю проекты";

    document.querySelector("#skills-count").textContent = developer.skills.length + " навыков:";
    const skillsList = document.querySelector("#skills-list");
    skillsList.replaceChildren();
    developer.skills.forEach((skill) => {
        const span = document.createElement("span");
        span.textContent = skill;
        skillsList.appendChild(span);
    });
    skillsList.classList.add("pill-row");

    const visits = getSessionNumber("visits", 0) + 1;
    setSessionValue("visits", visits);
    document.querySelector("#session-visits").textContent = `Загрузок вкладки: ${visits}`;
}