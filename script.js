function enterGalaxy() {
    const welcome = document.getElementById("welcome");
    const universe = document.getElementById("universe");

    welcome.style.display = "none";
    universe.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    revealSections();
}

function goTo(sectionId) {
    const section = document.getElementById(sectionId);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

function goHome() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

function revealSections() {
    document.querySelectorAll(".info-section").forEach(section => {
        observer.observe(section);
    });
}

// Create extra stars
const stars = document.getElementById("stars");

for (let i = 0; i < 70; i++) {
    const star = document.createElement("span");

    star.style.position = "absolute";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.width = "2px";
    star.style.height = "2px";
    star.style.borderRadius = "50%";
    star.style.background = "white";
    star.style.opacity = Math.random();
    star.style.boxShadow = "0 0 8px #d8a5ff";

    stars.appendChild(star);
}