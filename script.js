// ANIMATIONS AU DEFILEMENT

const sections = document.querySelectorAll("main section");

if ("IntersectionObserver" in window) {

    document.documentElement.classList.add("js-animations");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.1
    });

    sections.forEach((section) => {
        observer.observe(section);
    });

}


// ANIMATION DES NOMS SUPERPOSES

const nameStack = document.getElementById("name-stack");
const nameHint = document.getElementById("name-hint");

if (nameStack && nameHint) {

    nameStack.addEventListener("click", () => {

        const isSpread = nameStack.classList.toggle("spread");

        nameStack.setAttribute(
            "aria-pressed",
            String(isSpread)
        );

        if (isSpread) {
            nameHint.textContent =
                "CLIQUEZ POUR RASSEMBLER LES NOMS ✦";
        } else {
            nameHint.textContent =
                "CLIQUEZ SUR LES NOMS ✦";
        }

    });

}