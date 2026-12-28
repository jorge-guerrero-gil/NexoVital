/* ==========================================================================
   NexoVital - Lógica del lado cliente (js/main.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú móvil responsive
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }

    // 2. Validación del formulario de contacto (en cliente)
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const topic = document.getElementById('topic').value;
            const message = document.getElementById('message').value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || !email || !topic || !message) {
                showFeedback('Por favor, completa todos los campos obligatorios.', false);
                return;
            }

            if (!emailRegex.test(email)) {
                showFeedback('Introduce una dirección de correo electrónico válida.', false);
                return;
            }

            if (message.length < 10) {
                showFeedback('El mensaje debe contener al menos 10 caracteres.', false);
                return;
            }

            showFeedback(`¡Gracias, ${name}! Tu consulta ha sido validada correctamente en modo demostración.`, true);
            contactForm.reset();
        });
    }

    function showFeedback(text, isSuccess) {
        formFeedback.textContent = text;
        formFeedback.style.display = 'block';
        if (isSuccess) {
            formFeedback.style.backgroundColor = '#ccfbf1';
            formFeedback.style.color = '#0f766e';
            formFeedback.style.border = '1px solid #5eead4';
        } else {
            formFeedback.style.backgroundColor = '#fee2e2';
            formFeedback.style.color = '#991b1b';
            formFeedback.style.border = '1px solid #fca5a5';
        }
    }

    // 3. Acordeón interactivo para Preguntas Frecuentes (FAQ)
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach((btn) => {
        btn.addEventListener('click', () => {
            const answer = btn.nextElementSibling;
            const symbol = btn.querySelector('span');
            const isOpen = answer.style.display === 'block';

            answer.style.display = isOpen ? 'none' : 'block';
            if (symbol) symbol.textContent = isOpen ? '+' : '−';
        });
    });
});