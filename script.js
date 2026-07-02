// Smooth scroll from hero button to blog section
const readMoreBtn = document.getElementById("readMoreBtn");

readMoreBtn.addEventListener("click", () => {
    document.getElementById("blog").scrollIntoView({
        behavior: "smooth"
    });
});

// Navigation smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// Accordion functionality
const accordionButtons = document.querySelectorAll(".accordion-btn");

accordionButtons.forEach(button => {

    button.addEventListener("click", () => {

        const content = button.nextElementSibling;

        // Close other open sections
        accordionButtons.forEach(item => {

            if (item !== button) {
                item.nextElementSibling.style.maxHeight = null;
            }

        });

        // Toggle current section
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight =
                content.scrollHeight + "px";
        }

    });

});

// Call-to-action button
const ctaBtn = document.getElementById("ctaBtn");

ctaBtn.addEventListener("click", () => {

    alert(
        "Thank you for your interest in SEO Specialist!\n\n" +
        "Connect your contact form, WhatsApp link, or CRM here " +
        "to start receiving leads from your website."
    );

});

// Sticky header shadow effect on scroll
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.boxShadow =
            "0 12px 30px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.08)";
    }

});

// Fade-in animation for sections
const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(
    ".blog-post, .faq-item, .cta-section"
).forEach(section => {

    section.classList.add("hidden-section");
    observer.observe(section);

});