
/* ========================================
   1. LANGUAGE SWITCHER
======================================== */

const languageButtons = document.querySelectorAll("[data-lang-switch]");
const languageElements = document.querySelectorAll("[data-lang]");

function setLanguage(language) {

    languageElements.forEach(element => {
        element.hidden = element.dataset.lang !== language;
    });

    languageButtons.forEach(button => {
        const isActive = button.dataset.langSwitch === language;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive);
    });

    document.documentElement.lang = language;
}

languageButtons.forEach(button => {
    button.addEventListener("click", () => {
        setLanguage(button.dataset.langSwitch);
    });
});

setLanguage("en");


/* ========================================
   2. MOBILE MENU
======================================== */

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {

    function closeMenu() {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("is-open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}



/* ========================================
   3. SCROLL REVEAL ANIMATIONS
======================================== */

const revealElements = document.querySelectorAll(
    "main > section, .project-item, .capability-item"
);

if ("IntersectionObserver" in window) {

    document.documentElement.classList.add("js-enabled");

    const revealObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                } else {
                    entry.target.classList.remove("is-visible");
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}


/* ========================================
   4. COPY EMAIL
======================================== */

const copyEmailButton = document.querySelector("[data-copy-email]");
const copyFeedback = document.querySelector(".copy-feedback");

if (copyEmailButton && copyFeedback) {

    copyEmailButton.addEventListener("click", async () => {

        const email = "andlansch@gmail.com";

        try {

            await navigator.clipboard.writeText(email);

            copyFeedback.textContent =
                document.documentElement.lang === "es"
                    ? "¡Correo copiado!"
                    : "Email copied!";

        } catch (error) {

            copyFeedback.textContent =
                document.documentElement.lang === "es"
                    ? "No se pudo copiar. Selecciona el correo."
                    : "Could not copy. Please select the email.";

        }

    });
}
