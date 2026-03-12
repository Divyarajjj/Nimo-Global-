document.addEventListener("DOMContentLoaded", () => {

    // ── Scroll Reveal ─────────────────────────────────────────
    const revealElements = document.querySelectorAll(".reveal, .card-reveal");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));


    // ── Navbar scroll state ───────────────────────────────────
    const navbar = document.getElementById("navbar");
    if (navbar) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 10) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        }, { passive: true });
    }


    // ── Mobile hamburger toggle ───────────────────────────────
    const hamburger = document.getElementById("hamburger");
    const navLinks  = document.getElementById("navLinks");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navLinks.classList.toggle("show");
            navLinks.classList.toggle("open");
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navLinks.classList.remove("show");
                navLinks.classList.remove("open");
            });
        });
    }


    // ── Page navigation ───────────────────────────────────────
    window.navigateTo = function (page) {
        document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
        document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active"));

        const target = document.getElementById("page-" + page);
        if (target) {
            target.classList.add("active");
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        const activeLink = document.querySelector(`.nav-links a[data-page="${page}"]`);
        if (activeLink) activeLink.classList.add("active");

        // Re-observe newly visible reveal elements
        document.querySelectorAll(".reveal, .card-reveal").forEach(el => {
            if (!el.classList.contains("visible")) {
                observer.observe(el);
            }
        });
    };


    // ── Scroll to contact ─────────────────────────────────────
    window.scrollToContact = function () {
        const contact = document.getElementById("contact-section");
        if (contact) {
            contact.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };


    // ── Contact form handler ──────────────────────────────────
    window.handleFormSubmit = function () {
        const btn = document.querySelector(".form-submit");
        if (btn) {
            btn.textContent = "Message Sent ✓";
            btn.style.background = "#1F5FBF";
            btn.disabled = true;
            setTimeout(() => {
                btn.textContent = "Send Message";
                btn.style.background = "";
                btn.disabled = false;
            }, 3000);
        }
    };


    // ── Initial page load fade-in ─────────────────────────────
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.5s ease";
    requestAnimationFrame(() => {
        document.body.style.opacity = "1";
    });

});