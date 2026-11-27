
// =================================
// 01. ANIMACIONES AL HACER SCROLL
// =================================

const animatedElements = document.querySelectorAll(
    '.about-categories article, .update-card, .project-card, .music-feature'
);

animatedElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

animatedElements.forEach(element => {
    observer.observe(element);
});


// =================================
// 02. EFECTO DE ENTRADA DEL HERO
// =================================

window.addEventListener('DOMContentLoaded', () => {

    const hero = document.querySelector('.hero');

    hero.classList.add('hero-loaded');

});

// =================================
// 03. CUSTOM CURSOR MOVEMENT
// =================================

const cursor = document.querySelector('.custom-cursor');
const aura = document.querySelector('.cursor-aura');

if (
    window.matchMedia('(pointer: fine)').matches &&
    cursor &&
    aura
) {

    let mouseX = 0;
    let mouseY = 0;

    let auraX = 0;
    let auraY = 0;

    document.addEventListener('mousemove', (event) => {

        mouseX = event.clientX;
        mouseY = event.clientY;

        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;

    });

    function animateAura() {

        auraX += (mouseX - auraX) * 0.12;
        auraY += (mouseY - auraY) * 0.12;

        aura.style.left = `${auraX}px`;
        aura.style.top = `${auraY}px`;

        requestAnimationFrame(animateAura);

    }

    animateAura();

    document.querySelectorAll(
        'a, button, .project-card, .update-card, .track-card, .scrap, .chaos-title'
    ).forEach(element => {

        element.addEventListener('mouseenter', () => {
            aura.classList.add('hovering');
        });

        element.addEventListener('mouseleave', () => {
            aura.classList.remove('hovering');
        });

    });

}


// =================================
// ARNF — CODE STREAM GENERATOR
// =================================

const codeStream = document.getElementById("code-stream");

if (codeStream) {

    const fragments = [
        "01001010 10100101",
        "const reality = undefined;",
        "ACCESS_DENIED // 403",
        "while(true) { create(); }",
        "0x7F 0x2A 0xFF",
        "SYSTEM_OVERRIDE",
        "ERROR: SIGNAL_CORRUPTED",
        "function breakPattern() {}",
        ">>> INITIALIZING CHAOS",
        "if(dreams !== reality)",
        "REWRITE_THE_SYSTEM.exe",
        "memory.dump()",
        "NULL_POINTER_EXCEPTION",
        "01100001 01110010",
        "process.destroy();",
        "undefined // everywhere"
    ];

    // Crear columnas independientes

    for (let i = 0; i < 9; i++) {

        const column = document.createElement("div");
        column.classList.add("code-column");

        column.style.left = `${i * 12}%`;
        column.style.setProperty(
            "--duration",
            `${18 + Math.random() * 22}s`
        );
        column.style.setProperty(
            "--delay",
            `${-Math.random() * 25}s`
        );
        column.style.setProperty(
            "--opacity",
            `${0.08 + Math.random() * 0.12}`
        );

        // Fragmentos de código

        for (let j = 0; j < 35; j++) {
            const line = document.createElement("span");

            line.textContent =
                fragments[Math.floor(Math.random() * fragments.length)];

            column.appendChild(line);
        }

        codeStream.appendChild(column);
    }

    // Interferencias horizontales

    function createFlash() {

        const flash = document.createElement("div");
        flash.classList.add("digital-flash");

        flash.style.top = `${Math.random() * 100}%`;
        flash.style.left = `${Math.random() * 100}%`;
        flash.style.width = `${20 + Math.random() * 180}px`;

        document.body.appendChild(flash);

        setTimeout(() => {
            flash.remove();
        }, 300);
    }

    setInterval(() => {
        if (Math.random() > 0.35) {
            createFlash();
        }
    }, 450);
}

// =================================
// CAT.EXE — AUDIO PLAYER
// =================================

const catAudio = document.getElementById("cat-audio");
const catPlayer = document.getElementById("cat-player");
const catToggle = document.getElementById("cat-player-toggle");
const catToggleIcon = document.getElementById("cat-toggle-icon");
const catPlay = document.getElementById("cat-play");
const catTime = document.getElementById("cat-time");
const catProgress = document.getElementById("cat-progress-fill");

const CAT_PREVIEW_LENGTH = 30;

if (
    catAudio &&
    catPlayer &&
    catToggle &&
    catPlay
) {
    // Abrir y cerrar el reproductor

    catToggle.addEventListener("click", () => {
        const isOpening = catPlayer.hidden;

        catPlayer.hidden = !isOpening;
        catToggleIcon.textContent = isOpening ? "▼" : "▶";

        if (!isOpening) {
            catAudio.pause();
            catPlay.textContent = "▶";
        }
    });

    // Reproducir / pausar

    catPlay.addEventListener("click", () => {
        if (catAudio.paused) {
            if (catAudio.currentTime >= CAT_PREVIEW_LENGTH) {
                catAudio.currentTime = 0;
            }

            catAudio.play().catch(error => {
                console.error("No se pudo reproducir cat.exe:", error);
            });
        } else {
            catAudio.pause();
        }
    });

    // Actualizar barra y tiempo

    catAudio.addEventListener("timeupdate", () => {
        const current = catAudio.currentTime;
        const percentage = Math.min(
            (current / CAT_PREVIEW_LENGTH) * 100,
            100
        );

        catProgress.style.width = `${percentage}%`;

        const formatTime = seconds => {
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);

            return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
        };

        catTime.textContent =
            `${formatTime(current)} / 00:30`;

        // Detener al terminar el fragmento

        if (current >= CAT_PREVIEW_LENGTH) {
            if (current >= CAT_PREVIEW_LENGTH) {
    catAudio.pause();
    catAudio.currentTime = 0;
    catProgress.style.width = "0%";
    catTime.textContent = "00:00 / 00:30";
}
        }
    });

    catAudio.addEventListener("play", () => {
        catPlay.textContent = "Ⅱ";
    });

    catAudio.addEventListener("pause", () => {
        catPlay.textContent = "▶";
    });

    catAudio.addEventListener("ended", () => {
        catPlay.textContent = "▶";
    });
}

// =================================
// BREAK — IDEA PLAYER
// =================================

const breakAudio = document.getElementById("break-audio");
const breakPlay = document.getElementById("break-play");
const breakTime = document.getElementById("break-time");
const breakProgress = document.getElementById("break-progress-fill");

const BREAK_PREVIEW_LENGTH = 30;

if (breakAudio && breakPlay && breakTime && breakProgress) {

    const formatBreakTime = seconds => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);

        return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    };

    breakPlay.addEventListener("click", () => {
        if (breakAudio.paused) {

            if (breakAudio.currentTime >= BREAK_PREVIEW_LENGTH) {
                breakAudio.currentTime = 0;
            }

            breakAudio.play().catch(error => {
                console.error("No se pudo reproducir BREAK:", error);
            });

        } else {
            breakAudio.pause();
        }
    });

    breakAudio.addEventListener("timeupdate", () => {
        const current = breakAudio.currentTime;

        breakProgress.style.width =
            `${Math.min((current / BREAK_PREVIEW_LENGTH) * 100, 100)}%`;

        breakTime.textContent =
            `${formatBreakTime(current)} / 00:30`;

        if (current >= BREAK_PREVIEW_LENGTH) {
            breakAudio.pause();
            breakAudio.currentTime = 0;
            breakProgress.style.width = "0%";
            breakTime.textContent = "00:00 / 00:30";
        }
    });

    breakAudio.addEventListener("play", () => {
        breakPlay.textContent = "Ⅱ";
    });

    breakAudio.addEventListener("pause", () => {
        breakPlay.textContent = "▶";
    });
}