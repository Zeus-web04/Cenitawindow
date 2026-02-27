// --------------------
// THROTTLE FUNCTION
// --------------------
function throttle(func, limit) {
    let waiting = false;
    return function () {
        if (!waiting) {
            func.apply(this, arguments);
            waiting = true;
            setTimeout(() => waiting = false, limit);
        }
    };
}

// --------------------
// DEBOUNCE FUNCTION
// --------------------
function debounce(func, delay) {
    let timeout;
    return function () {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, arguments), delay);
    };
}

// --------------------
// LOAD EVENT
// --------------------
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    loader.classList.add("hidden");
});

// --------------------
// RESIZE EVENT
// --------------------
function updateHUD() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    document.getElementById("width").textContent = width;
    document.getElementById("height").textContent = height;

    let device;
    if (width < 600) device = "Mobile";
    else if (width < 1024) device = "Tablet";
    else device = "Desktop";

    document.getElementById("device").textContent = device;

    const main = document.querySelector("main");
    if (width > 900) {
        main.classList.add("two-columns");
    } else {
        main.classList.remove("two-columns");
    }
}

window.addEventListener("resize", debounce(updateHUD, 200));
updateHUD();

// --------------------
// SCROLL EVENT
// --------------------
function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;

    // Progress Bar
    document.getElementById("progress-bar").style.width = scrollPercent + "%";

    // Unlock Sections
    document.querySelectorAll(".level, .boss").forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            section.classList.add("unlocked");
        }
    });
    // Cyberpunk title glitch effect
const hero = document.querySelector(".hero");

setInterval(() => {
    hero.style.textShadow = `
        ${Math.random()*10}px ${Math.random()*5}px 20px #ff00ff,
        -${Math.random()*10}px -${Math.random()*5}px 20px #00ffff
    `;
}, 200);

    // Boss Warning
    const bossWarning = document.getElementById("boss-warning");
    if (scrollPercent > 70) {
        bossWarning.style.display = "block";
    } else {
        bossWarning.style.display = "none";
    }
}

window.addEventListener("scroll", throttle(handleScroll, 100));
// Update difficulty based on visible section
document.querySelectorAll(".level, .boss").forEach(section => {
    const rect = section.getBoundingClientRect();

    if (rect.top < window.innerHeight / 2) {
        const difficulty = section.dataset.difficulty;
        const difficultyText = ["Easy", "Medium", "Hard", "Extreme", "Nightmare"];
        document.getElementById("difficulty-level").textContent = difficultyText[difficulty - 1];
    }
});

// Boss health animation
const bossHealth = document.getElementById("boss-health-bar");

window.addEventListener("scroll", () => {
    const bossSection = document.querySelector(".boss");
    const rect = bossSection.getBoundingClientRect();

    if (rect.top < window.innerHeight) {
        bossHealth.style.width = "100%";
    }
});
// --------------------
// LEVEL CLICK SYSTEM
// --------------------

document.querySelectorAll(".start-btn").forEach(button => {
    button.addEventListener("click", function () {
        const section = this.closest(".level, .boss");
        const difficulty = section.dataset.difficulty;

        document.getElementById("difficulty-level").textContent =
            difficulty == 5 ? "MAXIMUM" :
            difficulty == 4 ? "Extreme" :
            difficulty == 3 ? "High" :
            difficulty == 2 ? "Moderate" :
            "Low";

        alert("Mission Started! Difficulty Level: " + difficulty);
    });
});