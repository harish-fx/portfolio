
// ========================================
// HARISH PORTFOLIO - JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. MOBILE NAVIGATION
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");
            menuBtn.setAttribute("aria-expanded", isOpen);
        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");
            });
        });
    }


    // 2. CUSTOM CURSOR (DESKTOP ONLY)
    if (window.matchMedia("(pointer: fine)").matches) {

        const cursorDot = document.createElement("div");
        const cursorRing = document.createElement("div");

        cursorDot.className = "cursor-dot";
        cursorRing.className = "cursor-ring";

        document.body.appendChild(cursorDot);
        document.body.appendChild(cursorRing);

        const cursorStyle = document.createElement("style");

        cursorStyle.textContent = `
            .cursor-dot {
                width: 7px;
                height: 7px;
                background: #55d6ff;
                border-radius: 50%;
                position: fixed;
                top: 0;
                left: 0;
                pointer-events: none;
                z-index: 99999;
                transform: translate(-50%, -50%);
            }

            .cursor-ring {
                width: 35px;
                height: 35px;
                border: 1px solid rgba(85, 214, 255, 0.8);
                border-radius: 50%;
                position: fixed;
                top: 0;
                left: 0;
                pointer-events: none;
                z-index: 99998;
                transform: translate(-50%, -50%);
                transition: width 0.2s, height 0.2s;
            }

            a:hover ~ .cursor-ring,
            button:hover ~ .cursor-ring {
                width: 50px;
                height: 50px;
            }

            @media (max-width: 768px) {
                .cursor-dot, .cursor-ring {
                    display: none;
                }
            }
        `;

        document.head.appendChild(cursorStyle);

        let mouseX = 0;
        let mouseY = 0;
        let ringX = 0;
        let ringY = 0;

        document.addEventListener("mousemove", (event) => {
            mouseX = event.clientX;
            mouseY = event.clientY;

            cursorDot.style.left = mouseX + "px";
            cursorDot.style.top = mouseY + "px";
        });

        function animateCursor() {
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;

            cursorRing.style.left = ringX + "px";
            cursorRing.style.top = ringY + "px";

            requestAnimationFrame(animateCursor);
        }

        animateCursor();
    }


    // 3. SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        revealElements.forEach(element => observer.observe(element));
    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // 4. CURRENT YEAR (if an element exists)
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    // 5. ANIMATED TYPING EFFECT
    const typingElement = document.querySelector(".typing-text");

    if (typingElement) {
        const roles = [
            "Full Stack Developer",
            "Python Developer",
            "Django Developer",
            "Cybersecurity Learner",
            "Web Application Developer"
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const currentRole = roles[roleIndex];

            if (deleting) {
                charIndex--;
            } else {
                charIndex++;
            }

            typingElement.textContent = currentRole.substring(0, charIndex);

            let speed = deleting ? 45 : 90;

            if (!deleting && charIndex === currentRole.length) {
                deleting = true;
                speed = 1300;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                speed = 400;
            }

            setTimeout(typeEffect, speed);
        }

        typeEffect();
    }


// 6. DARK / LIGHT MODE
    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {
        const savedTheme = localStorage.getItem("portfolio-theme");

        if (savedTheme === "light") {
            document.body.classList.add("light-mode");
        }

        function updateThemeIcon() {
            const icon = themeToggle.querySelector("i");
            const isLight = document.body.classList.contains("light-mode");

            if (icon) {
                icon.className = isLight ? "fas fa-moon" : "fas fa-sun";
            }

            themeToggle.setAttribute(
                "aria-label",
                isLight ? "Switch to dark mode" : "Switch to light mode"
            );
        }

        updateThemeIcon();

        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");

            const theme = document.body.classList.contains("light-mode")
                ? "light"
                : "dark";

            localStorage.setItem("portfolio-theme", theme);
            updateThemeIcon();
        });
    }


});
