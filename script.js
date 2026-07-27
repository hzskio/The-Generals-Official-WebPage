/* ==========================================
   SELECT ELEMENTS
========================================== */

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const navigationMenu = document.querySelector(".navigation-menu");
const navigationLinks = document.querySelectorAll(".navigation-link");
const sections = document.querySelectorAll("section");


/* ==========================================
   STICKY HEADER
========================================== */

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* ==========================================
   MOBILE MENU
========================================== */

menuButton.addEventListener("click", () => {

    menuButton.classList.toggle("active");

    navigationMenu.classList.toggle("active");

});


/* ==========================================
   CLOSE MENU AFTER CLICK
========================================== */

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigationMenu.classList.remove("active");

        menuButton.classList.remove("active");

    });

});


/* ==========================================
   ACTIVE NAVIGATION LINK
========================================== */

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(link => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});
/* ==========================================
   SCROLL REVEAL ANIMATION
========================================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold:0.15
    }
);

revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* ==========================================
   SMOOTH SCROLL FOR NAVIGATION LINKS
========================================== */

navigationLinks.forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (!targetId || !targetId.startsWith("#")) {
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (!targetSection) {
            return;
        }

        event.preventDefault();

        const headerHeight = header.offsetHeight;

        const targetPosition =
            targetSection.offsetTop - headerHeight;

        window.scrollTo({
            top:targetPosition,
            behavior:"smooth"
        });

    });

});


/* ==========================================
   CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
========================================== */

document.addEventListener("click", event => {

    const clickedInsideMenu =
        navigationMenu.contains(event.target);

    const clickedMenuButton =
        menuButton.contains(event.target);

    if (
        navigationMenu.classList.contains("active") &&
        !clickedInsideMenu &&
        !clickedMenuButton
    ) {

        navigationMenu.classList.remove("active");

        menuButton.classList.remove("active");

    }

});


/* ==========================================
   CLOSE MOBILE MENU WITH ESCAPE KEY
========================================== */

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        navigationMenu.classList.contains("active")
    ) {

        navigationMenu.classList.remove("active");

        menuButton.classList.remove("active");

        menuButton.focus();

    }

});


/* ==========================================
   HEADER STATE ON PAGE LOAD
========================================== */

function updateHeaderState() {

    if (window.scrollY > 80) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

updateHeaderState();


/* ==========================================
   INITIAL REVEAL CHECK
========================================== */

window.addEventListener("load", () => {

    revealElements.forEach(element => {

        const elementPosition =
            element.getBoundingClientRect().top;

        const screenHeight =
            window.innerHeight;

        if (elementPosition < screenHeight - 60) {

            element.classList.add("active");

            revealObserver.unobserve(element);

        }

    });

});