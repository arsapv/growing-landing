import { getItem, setItem, removeItem } from "./storage.js";

function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) resolve("Заявка принята!");
            else reject(new Error("Ошибка отправки"));
        }, 2000);
    });
}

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

export function initForm() {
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

    const formStatus = document.querySelector("#form-status");
    const spinner = formStatus.querySelector(".spinner");
    const statusText = document.querySelector("#status-text");
    const sendBtn = document.querySelector("#send-btn");

    const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRe = /^\+996\d{9}$/;

    let sending = false;

    function showResult(input, error, message) {
        error.textContent = message;
        input.classList.toggle("invalid", message !== "");
        input.classList.toggle("valid", message === "");
        input.setAttribute("aria-invalid", String(message !== ""));
        return message === "";
    }

    function validateName() {
        const value = nameInput.value.trim();
        if (value.length < 2 || value.length > 50) {
            return showResult(nameInput, nameError, "Имя должно содержать от 2 до 50 символов");
        }
        if (!nameRe.test(value)) {
            return showResult(nameInput, nameError, "Используйте только буквы, пробел или дефис");
        }
        return showResult(nameInput, nameError, "");
    }

    function validateEmail() {
        const valid = emailRe.test(emailInput.value.trim());
        return showResult(emailInput, emailError, valid ? "" : "Введите корректный email");
    }

    function validatePhone() {
        const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
        const valid = phoneRe.test(phone);
        return showResult(phoneInput, phoneError, valid ? "" : "Введите номер в формате +996 (XXX) XXX-XXX");
    }

    function validateService() {
        const valid = serviceSelect.value !== "";
        return showResult(serviceSelect, serviceError, valid ? "" : "Выберите услугу из списка");
    }

    function validateMessage() {
        const length = messageInput.value.trim().length;
        const valid = length >= 10 && length <= 500;
        return showResult(messageInput, messageError, valid ? "" : "Сообщение должно содержать от 10 до 500 символов");
    }

    function validateAgreement() {
        return showResult(
            agreementInput,
            agreementError,
            agreementInput.checked ? "" : "Подтвердите согласие на обработку данных"
        );
    }

    function updateMessageCounter() {
        messageCounter.textContent = `${messageInput.value.length} / 500`;
    }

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
        updateMessageCounter();
    }

    function setState(type, message = "") {
        formStatus.classList.remove("loading", "success", "error");
        formStatus.classList.add(type);
        formStatus.hidden = false;
        spinner.hidden = type !== "loading";
        statusText.textContent = message;
        sendBtn.disabled = type === "loading";
    }

    messageInput.value = getItem("draft", "");
    updateMessageCounter();

    messageInput.addEventListener("input", () => {
        updateMessageCounter();
        setItem("draft", messageInput.value);
    });

    phoneInput.addEventListener("keydown", (event) => {
        if (event.key !== "Backspace") return;
        const start = phoneInput.selectionStart;
        const end = phoneInput.selectionEnd;
        if (start !== end || start === null || start === 0) return;

        const currentValue = phoneInput.value;
        if (/\D/.test(currentValue[start - 1])) {
            event.preventDefault();
            if (start <= 6) {
                if (extractNationalDigits(currentValue).length === 0) phoneInput.value = "";
                return;
            }
            const digitsBefore = extractNationalDigits(currentValue.slice(0, start));
            const digitsAfter = currentValue.slice(start).replace(/\D/g, "");
            phoneInput.value = formatKyrgyzPhone((digitsBefore.slice(0, -1) + digitsAfter).slice(0, 9));
        }
    });

    phoneInput.addEventListener("input", () => {
        phoneInput.value = formatKyrgyzPhone(extractNationalDigits(phoneInput.value));
    });

    document.querySelector("#services-list").addEventListener("click", (event) => {
        const orderButton = event.target.closest(".service-order-btn");
        if (!orderButton) return;

        serviceSelect.value = orderButton.dataset.service;
        validateService();
        contactForm.scrollIntoView({ behavior: "smooth" });
        nameInput.focus({ preventScroll: true });
    });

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
            removeItem("draft");
            setState("success", result);
        } catch (err) {
            setState("error", err.message);
        } finally {
            sending = false;
            sendBtn.disabled = false;
        }
    });
}