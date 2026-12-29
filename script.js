
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. SELECT ELEMENTS TO ANIMATE
    // ==========================================

    const animatedElements = document.querySelectorAll(
        ".stats, .content-section, .skill-card, .education-card, " +
        ".training-card, .project-card, .architecture-node, " +
        ".rule-card, .evidence-figure"
    );


    // ==========================================
    // 2. ADD REVEAL CLASSES
    // ==========================================

    animatedElements.forEach(element => {
        element.classList.add("reveal");
    });


    // ==========================================
    // 3. SCROLL REVEAL ANIMATIONS
    // ==========================================

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        animatedElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        animatedElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // ==========================================
    // 4. ACTIVE NAVIGATION LINK
    // ==========================================

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navLinks = document.querySelectorAll(
        ".navbar nav a"
    );

    if ("IntersectionObserver" in window) {

        const activeObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        navLinks.forEach(link => {

                            const isActive =
                                link.getAttribute("href") ===
                                `#${entry.target.id}`;

                            link.classList.toggle("active", isActive);

                        });

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach(section => {
            activeObserver.observe(section);
        });

    }


    // ==========================================
    // 5. AUTOMATIC COPYRIGHT YEAR
    // ==========================================

    const copyright = document.querySelector("footer span");

    if (copyright) {

        copyright.textContent =
            `© ${new Date().getFullYear()} Omar Missaoui`;

    }


    // ==========================================
    // 6. SECURE EXTERNAL LINKS
    // ==========================================

    document.querySelectorAll('a[target="_blank"]').forEach(link => {

        link.setAttribute(
            "rel",
            "noopener noreferrer"
        );

    });


    // ==========================================
    // 7. PORTFOLIO INITIALIZATION
    // ==========================================

    console.log(
        "Omar Missaoui Portfolio initialized successfully."
    );

});
