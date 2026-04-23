const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const yearSpan = document.getElementById('current-year');
const contactForm = document.getElementById('contact-form');

if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
        siteNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', siteNav.classList.contains('open'));
    });
}

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = contactForm.querySelector('#name');
        const email = contactForm.querySelector('#email');
        const message = contactForm.querySelector('#message');
        const feedback = contactForm.querySelector('#form-feedback');

        let valid = true;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name.value.trim()) {
            name.focus();
            valid = false;
        } else if (!emailRegex.test(email.value.trim())) {
            email.focus();
            valid = false;
        } else if (!message.value.trim()) {
            message.focus();
            valid = false;
        }

        if (!valid) {
            feedback.textContent = 'Please complete all fields with a valid email address.';
            feedback.style.color = 'var(--danger)';
            return;
        }

        feedback.textContent = 'Thank you! Your message has been received. We will contact you soon.';
        feedback.style.color = 'var(--success)';
        contactForm.reset();
    });
}
