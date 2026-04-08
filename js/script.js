// ===========================
// Youhanna & Jolie Engagement
// ===========================

(function () {
    "use strict";

    // ===========================
    // Countdown Timer (Cairo / Africa/Cairo timezone)
    // ===========================
    // The event is on April 13, 2026 at 8:00 PM Cairo time (UTC+2).
    // We store the target as a fixed UTC timestamp so the countdown
    // is correct for visitors in any timezone.
    const countDownDate = Date.UTC(2026, 3, 13, 18, 0, 0); // 20:00 Cairo = 18:00 UTC

    function updateCountdown() {
        const now = Date.now();
        const distance = countDownDate - now;

        if (distance < 0) {
            document.getElementById("days").textContent = "00";
            document.getElementById("hours").textContent = "00";
            document.getElementById("minutes").textContent = "00";
            document.getElementById("seconds").textContent = "00";

            const title = document.querySelector(".countdown-section .section-title");
            if (title) {
                title.textContent = "The Celebration Has Begun!";
            }
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").textContent = String(days).padStart(2, '0');
        document.getElementById("hours").textContent = String(hours).padStart(2, '0');
        document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
        document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ===========================
    // Floating Petals Effect
    // ===========================
    const petalsContainer = document.getElementById("petals-container");
    const petalColors = [
        "rgba(212, 134, 142, 0.6)",   // rose
        "rgba(232, 180, 184, 0.5)",    // soft rose
        "rgba(201, 169, 110, 0.45)",   // gold
        "rgba(155, 142, 196, 0.5)",    // lavender
        "rgba(212, 204, 235, 0.4)",    // light lavender
        "rgba(181, 208, 181, 0.5)",    // sage
    ];

    function createPetal() {
        const petal = document.createElement("div");
        petal.classList.add("petal");

        const size = Math.random() * 10 + 6;
        const left = Math.random() * 100;
        const duration = Math.random() * 8 + 10;
        const delay = Math.random() * 6;
        const color = petalColors[Math.floor(Math.random() * petalColors.length)];

        petal.style.width = size + "px";
        petal.style.height = size + "px";
        petal.style.left = left + "%";
        petal.style.backgroundColor = color;
        petal.style.animationDuration = duration + "s";
        petal.style.animationDelay = delay + "s";
        petal.style.opacity = Math.random() * 0.4 + 0.2;

        petalsContainer.appendChild(petal);

        // Remove petal after animation completes
        setTimeout(() => {
            if (petal.parentNode) {
                petal.parentNode.removeChild(petal);
            }
        }, (duration + delay) * 1000);
    }

    // Create initial batch of petals
    for (let i = 0; i < 15; i++) {
        setTimeout(createPetal, i * 400);
    }

    // Continue creating petals periodically
    setInterval(createPetal, 2500);

    // ===========================
    // Music Control
    // ===========================
    const audio = document.getElementById("my_audio");
    const musicBtn = document.getElementById("music-btn");
    const musicIcon = document.getElementById("music-icon");
    let isPlaying = false;

    if (musicBtn && audio) {
        musicBtn.addEventListener("click", function () {
            if (isPlaying) {
                audio.pause();
                musicIcon.className = "fa-solid fa-volume-xmark";
                musicBtn.classList.remove("playing");
                isPlaying = false;
            } else {
                audio.play().then(() => {
                    musicIcon.className = "fa-solid fa-volume-high";
                    musicBtn.classList.add("playing");
                    isPlaying = true;
                }).catch(() => {
                    // Autoplay blocked
                });
            }
        });
    }

    // ===========================
    // Intersection Observer for Animations
    // ===========================
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe sections for reveal animations
    document.querySelectorAll(".countdown-section, .details-section, .invitation-section, .footer-section").forEach(section => {
        section.classList.add("reveal");
        observer.observe(section);
    });

    // ===========================
    // Smooth parallax on hero
    // ===========================
    let ticking = false;
    window.addEventListener("scroll", function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                const scrolled = window.pageYOffset;
                const heroContent = document.querySelector(".hero-content");
                if (heroContent && scrolled < window.innerHeight) {
                    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                    heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
                }
                ticking = false;
            });
            ticking = true;
        }
    });

    // ===========================
    // Console Message
    // ===========================
    console.log(
        "%c💍 Youhanna & Jolie's Engagement 💍\n%cApril 13, 2026 • 8 PM\nCathedral of Archangel Michael, Aswan",
        "color: #6b5b95; font-size: 20pt; font-weight: bold; font-family: Georgia, serif;",
        "color: #d4868e; font-size: 12pt; font-family: Georgia, serif;"
    );

})();
