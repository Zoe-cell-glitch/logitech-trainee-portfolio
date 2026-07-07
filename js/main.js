document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       1. Particle Background
       ========================================== */
    const canvas = document.getElementById("particleCanvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let particles = [];
        let w, h;

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener("resize", resize);

        class Particle {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * w;
                this.y = Math.random() * h;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.4;
                this.speedY = (Math.random() - 0.5) * 0.4;
                this.opacity = Math.random() * 0.5 + 0.1;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.reset();
            }
            draw() {
                ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const particleCount = Math.min(80, Math.floor((w * h) / 20000));
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        let mouseX = -1000, mouseY = -1000;
        document.addEventListener("mousemove", function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateParticles() {
            ctx.clearRect(0, 0, w, h);
            for (let p of particles) {
                p.update();
                p.draw();
            }
            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 150) {
                        const opacity = (1 - dist / 150) * 0.15;
                        ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
                // Connection to mouse
                const dx = particles[i].x - mouseX;
                const dy = particles[i].y - mouseY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 200) {
                    const opacity = (1 - dist / 200) * 0.2;
                    ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
                    ctx.lineWidth = 1.2;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouseX, mouseY);
                    ctx.stroke();
                }
            }
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    /* ==========================================
       2. Typing Effect
       ========================================== */
    const typingEl = document.getElementById("typingText");
    if (typingEl) {
        const phrases = [
            "技术逻辑 \u00d7 客户意识 \u00d7 执行力",
            "理工背景 · 想进入销售与市场",
            "连续3年山东省长跑双冠军",
            "目标：罗技中国管理培训生"
        ];
        let phraseIdx = 0;
        let charIdx = 0;
        let isDeleting = false;
        let isPaused = false;

        function typeEffect() {
            const current = phrases[phraseIdx];
            if (isPaused) {
                isPaused = false;
                isDeleting = true;
                setTimeout(typeEffect, 100);
                return;
            }
            if (!isDeleting) {
                charIdx++;
                typingEl.textContent = current.substring(0, charIdx);
                if (charIdx === current.length) {
                    isPaused = true;
                    setTimeout(typeEffect, 2000);
                    return;
                }
                setTimeout(typeEffect, 50 + Math.random() * 40);
            } else {
                charIdx--;
                typingEl.textContent = current.substring(0, charIdx);
                if (charIdx === 0) {
                    isDeleting = false;
                    phraseIdx = (phraseIdx + 1) % phrases.length;
                    setTimeout(typeEffect, 400);
                    return;
                }
                setTimeout(typeEffect, 25 + Math.random() * 30);
            }
        }
        setTimeout(typeEffect, 800);
    }

    /* ==========================================
       3. Scroll Reveal Animations
       ========================================== */
    const revealElements = document.querySelectorAll(".reveal");
    if (revealElements.length) {
        const revealObserver = new IntersectionObserver(
            function (entries) {
                for (let entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        revealObserver.unobserve(entry.target);
                    }
                }
            },
            { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
        );
        for (let el of revealElements) {
            revealObserver.observe(el);
        }
    }

    /* ==========================================
       4. Navbar Scroll Effect
       ========================================== */
    const navbar = document.getElementById("navbar");
    let lastScrollY = 0;

    function handleNavScroll() {
        const scrollY = window.scrollY;
        if (scrollY > 80) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
        lastScrollY = scrollY;
    }
    window.addEventListener("scroll", handleNavScroll, { passive: true });

    /* ==========================================
       5. Active Nav Link Highlighting
       ========================================== */
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = [];

    for (let link of navLinks) {
        const href = link.getAttribute("href");
        if (href && href.startsWith("#")) {
            const section = document.getElementById(href.substring(1));
            if (section) sections.push({ link: link, section: section });
        }
    }

    function highlightNav() {
        let current = "";
        const scrollPos = window.scrollY + 150;
        for (let item of sections) {
            const top = item.section.offsetTop;
            const bottom = top + item.section.offsetHeight;
            if (scrollPos >= top && scrollPos < bottom) {
                current = item.link.getAttribute("href");
            }
        }
        for (let item of sections) {
            item.link.classList.toggle("active", item.link.getAttribute("href") === current);
        }
    }
    window.addEventListener("scroll", highlightNav, { passive: true });

    /* ==========================================
       6. Mobile Nav Toggle
       ========================================== */
    const navToggle = document.getElementById("navToggle");
    const navLinksList = document.querySelector(".nav-links");

    if (navToggle && navLinksList) {
        navToggle.addEventListener("click", function () {
            navLinksList.classList.toggle("open");
        });
        // Close on link click
        for (let link of navLinksList.querySelectorAll(".nav-link")) {
            link.addEventListener("click", function () {
                navLinksList.classList.remove("open");
            });
        }
    }

    /* ==========================================
       7. Resume Download (placeholder)
       ========================================== */
    const downloadBtn = document.getElementById("downloadResume");
    if (downloadBtn) {
        downloadBtn.addEventListener("click", function (e) {
            e.preventDefault();
            // Try to open the PDF from desktop
             // Try to open the PDF relative to the page
             const pdfName = "罗技中国管理培训生_何璐婷_2026届本科毕业生.pdf";
             window.open(pdfName, "_blank");
        });
    }

    /* ==========================================
       8. Bar Chart Animation on Scroll
       ========================================== */
    const bars = document.querySelectorAll(".bar");
    if (bars.length) {
        const barObserver = new IntersectionObserver(
            function (entries) {
                for (let entry of entries) {
                    if (entry.isIntersecting) {
                        const barsInView = entry.target.querySelectorAll(".bar");
                        for (let b of barsInView) {
                            const h = b.style.getPropertyValue("--h");
                            b.style.height = "0%";
                            setTimeout(function () {
                                b.style.height = h;
                            }, 100);
                        }
                        barObserver.unobserve(entry.target);
                    }
                }
            },
            { threshold: 0.3 }
        );
        const chartContainer = document.querySelector(".chart-placeholder");
        if (chartContainer) barObserver.observe(chartContainer);
    }

    console.log("Portfolio site initialized. Good luck with your Logitech application! \u2728");
});
/* --- Benchmark Accordion --- */
(function() {
    document.addEventListener("DOMContentLoaded", function() {
        var headers = document.querySelectorAll(".benchmark-header");
        headers.forEach(function(header) {
            header.addEventListener("click", function() {
                var card = this.closest(".benchmark-card");
                if (card) {
                    card.classList.toggle("active");
                }
            });
        });
    });
})();

