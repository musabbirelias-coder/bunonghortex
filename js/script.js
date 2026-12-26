
// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {

    navigation.classList.toggle("show");

    const isOpen = navigation.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close mobile menu after clicking a link

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


/* ==============================
   FAQ ACCORDION
================================ */

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {

    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {

        const isOpen = item.classList.contains('active');

        // Close all FAQ items
        faqItems.forEach((faq) => {
            faq.classList.remove('active');
            faq.querySelector('.faq-question')
                .setAttribute('aria-expanded', 'false');
        });

        // Open the clicked item if it was previously closed
        if (!isOpen) {
            item.classList.add('active');
            question.setAttribute('aria-expanded', 'true');
        }

    });

});
