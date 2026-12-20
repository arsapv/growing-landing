export function initFAQ() {
    const questions = document.querySelectorAll(".faq-question");

    for (const btn of questions) {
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
}