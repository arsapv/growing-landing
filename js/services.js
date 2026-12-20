let services = [];
const servicesList = document.querySelector("#services-list");

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const desc = document.createElement("p");
    desc.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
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

export function renderServices() {
    servicesList.replaceChildren();
    services.forEach((service, index) => {
        servicesList.appendChild(createServiceCard(service, index));
    });
}

export function setServices(data) {
    services = Array.isArray(data) ? data : [];
    renderServices();
}