(() => {
    const form = document.getElementById("bookingForm");
    const successAlert = document.getElementById("bookingSuccess");

    if (!(form instanceof HTMLFormElement) || !(successAlert instanceof HTMLElement)) {
        throw new Error("The booking form or its success alert is missing.");
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        form.classList.add("was-validated");

        if (form.checkValidity()) {
            successAlert.classList.remove("d-none");
            successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
        } else {
            successAlert.classList.add("d-none");
            form.querySelector(":invalid")?.focus();
        }
    });

    const hideSuccessAlert = () => successAlert.classList.add("d-none");
    form.addEventListener("input", hideSuccessAlert);
    form.addEventListener("change", hideSuccessAlert);

    const navbarCollapse = document.getElementById("mainNavbar");
    if (!(navbarCollapse instanceof HTMLElement) || !window.bootstrap?.Collapse) {
        throw new Error("The responsive navigation or Bootstrap collapse component is missing.");
    }

    navbarCollapse.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }

        const navAction = event.target.closest("a.nav-link, button.btn-offer");
        if (navAction && navbarCollapse.classList.contains("show") && window.matchMedia("(max-width: 991.98px)").matches) {
            window.bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
        }
    });

    const navLinks = Array.from(document.querySelectorAll(".navbar .nav-link[href^='#']"));
    const navSections = navLinks
        .map((link) => document.getElementById(link.hash.slice(1)))
        .filter((section) => section instanceof HTMLElement);

    const sectionObserver = new IntersectionObserver((entries) => {
        const visibleSections = entries
            .filter((entry) => entry.isIntersecting)
            .sort((first, second) => second.intersectionRatio - first.intersectionRatio);
        const activeSection = visibleSections[0];

        if (!activeSection) {
            return;
        }

        navLinks.forEach((link) => {
            const isActive = link.hash === `#${activeSection.target.id}`;
            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });

    navSections.forEach((section) => sectionObserver.observe(section));

    const currentYear = document.getElementById("currentYear");
    if (!(currentYear instanceof HTMLElement)) {
        throw new Error("The footer year element is missing.");
    }

    currentYear.textContent = String(new Date().getFullYear());
})();
