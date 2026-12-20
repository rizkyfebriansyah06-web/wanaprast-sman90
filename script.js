// ==========================================
// 1. SAPAAN OTOMATIS BERDASARKAN JAM
// ==========================================
(function initSapaan() {
    const sapaanElemen = document.getElementById("sapaan");
    if (!sapaanElemen) return;

    const jam = new Date().getHours();
    let sapaan;

    if (jam >= 5 && jam < 11) {
        sapaan = "🍃 Selamat Pagi! Selamat Datang di Wanaprasta";
    } else if (jam >= 11 && jam < 15) {
        sapaan = "☀️ Selamat Siang! Selamat Datang di Wanaprasta";
    } else if (jam >= 15 && jam < 18) {
        sapaan = "⛰️ Selamat Sore! Selamat Datang di Wanaprasta";
    } else {
        sapaan = "✨ Selamat Malam! Selamat Datang di Wanaprasta";
    }

    sapaanElemen.innerText = sapaan;
})();

// ==========================================
// 2. MODE GELAP (SINKRON DENGAN ANTI-FLASH)
// ==========================================
(function initModeGelap() {
    const tombolTema = document.getElementById("tombol-tema");
    const htmlEl = document.documentElement;
    const bodyEl = document.body;

    function terapkanTema(modeGelap) {
        if (modeGelap) {
            htmlEl.classList.add("dark-mode");
            bodyEl.classList.add("dark-mode");
            if (tombolTema) {
                tombolTema.innerHTML = '<i class="fas fa-sun"></i> Mode Terang';
                tombolTema.style.background = "linear-gradient(135deg, #ffb74d, #f57c00)";
            }
        } else {
            htmlEl.classList.remove("dark-mode");
            bodyEl.classList.remove("dark-mode");
            if (tombolTema) {
                tombolTema.innerHTML = '<i class="fas fa-moon"></i> Mode Gelap';
                tombolTema.style.background = "linear-gradient(135deg, var(--primary), var(--primary-dark))";
            }
        }

        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
            metaTheme.setAttribute("content", modeGelap ? "#121212" : "#ffffff");
        }
    }

    const statusTema = localStorage.getItem("tema-gelap");
    const sedangGelap =
        htmlEl.classList.contains("dark-mode") || statusTema === "aktif";

    if (sedangGelap) {
        terapkanTema(true);
    } else if (statusTema === "nonaktif") {
        terapkanTema(false);
    } else {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        terapkanTema(prefersDark);
    }

    if (tombolTema) {
        tombolTema.addEventListener("click", function () {
            const akanGelap = !bodyEl.classList.contains("dark-mode");
            terapkanTema(akanGelap);
            localStorage.setItem("tema-gelap", akanGelap ? "aktif" : "nonaktif");
        });
    }
})();

// ==========================================
// 3. ANIMASI ANGKA STATISTIK (TRIGGER VIEWPORT)
// ==========================================
(function initCounter() {
    const counters = document.querySelectorAll(".stat-number");
    if (counters.length === 0) return;

    function animateCounter(counter) {
        const target = parseInt(counter.getAttribute("data-count"), 10) || 0;
        const durasi = 1500;
        const startTime = performance.now();

        function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / durasi, 1);
            const eased = 1 - (1 - progress) * (1 - progress);
            counter.innerText = Math.floor(eased * target);

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                counter.innerText = target;
            }
        }
        requestAnimationFrame(step);
    }

    const statSection = document.querySelector(".stats");
    if ("IntersectionObserver" in window && statSection) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        counters.forEach(animateCounter);
                        observer.disconnect();
                    }
                });
            },
            { threshold: 0.3 }
        );
        observer.observe(statSection);
    } else {
        counters.forEach(animateCounter);
    }
})();

// ==========================================
// 4. SCROLL: HEADER SHRINK + BACK TO TOP
// ==========================================
(function initScrollEffects() {
    const header = document.querySelector(".header");
    const btnTop = document.getElementById("backToTop");

    function handleScroll() {
        if (header) {
            if (window.scrollY > 50) {
                header.style.padding = "10px 0";
                header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
            } else {
                header.style.padding = "16px 0";
                header.style.boxShadow = "var(--shadow)";
            }
        }

        if (btnTop) {
            btnTop.style.display = window.scrollY > 300 ? "block" : "none";
        }
    }

    handleScroll();

    let scrollTimeout;
    window.addEventListener(
        "scroll",
        function () {
            if (scrollTimeout) return;
            scrollTimeout = setTimeout(() => {
                handleScroll();
                scrollTimeout = null;
            }, 100);
        },
        { passive: true }
    );

    if (btnTop) {
        btnTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
})();

// ==========================================
// 5. MENU HAMBURGER
// ==========================================
(function initMobileMenu() {
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-menu ul li a");

    if (!menuToggle || !navMenu) return;

    menuToggle.addEventListener("click", function (e) {
        e.stopPropagation();
        const isOpen = navMenu.classList.toggle("aktif");
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", function () {
            navMenu.classList.remove("aktif");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", function (e) {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove("aktif");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && navMenu.classList.contains("aktif")) {
            navMenu.classList.remove("aktif");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
})();

// ==========================================
// 6. LIGHTBOX GALERI
// ==========================================
(function initLightbox() {
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImg = document.getElementById("lightboxImg");

    if (!lightbox || !lightboxImg) return;

    window.openLightbox = function (card) {
        const img = card.querySelector("img");
        if (!img) return;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || "Foto galeri";
        lightbox.classList.add("show");
        document.body.style.overflow = "hidden";
    };

    window.closeLightbox = function () {
        lightbox.classList.remove("show");
        document.body.style.overflow = "";
    };

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && lightbox.classList.contains("show")) {
            window.closeLightbox();
        }
    });

    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
            window.closeLightbox();
        }
    });
})();

// ==========================================
// 7. TOGGLE TEKS "LIHAT SELENGKAPNYA"
// ==========================================
window.toggleText = function (button) {
    const text = button.nextElementSibling;
    if (!text) return;

    text.classList.toggle("show");
    button.textContent = text.classList.contains("show")
        ? "Sembunyikan ↑"
        : "Lihat Selengkapnya →";
};

// ==========================================
// 8. AUTO-HIGHLIGHT LINK NAV AKTIF
// ==========================================
(function setActiveNav() {
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-menu ul li a").forEach((link) => {
        const href = link.getAttribute("href");
        if (href === currentPath) {
            link.classList.add("active");
        } else if (href && href.endsWith(".html")) {
            link.classList.remove("active");
        }
    });
})();

// ==========================================
// 9. TAHUN OTOMATIS DI FOOTER
// ==========================================
(function initTahun() {
    const tahunEl = document.getElementById("tahun");
    if (tahunEl) {
        tahunEl.textContent = new Date().getFullYear();
    }
})();