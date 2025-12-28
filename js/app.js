// Main Application Logic
document.addEventListener('DOMContentLoaded', () => {
    console.log('AI Business Solutions Loaded');

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Contact Form Handling
    const consultationForm = document.getElementById('consultation-form');
    if (consultationForm) {
        consultationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Hide Form
            consultationForm.style.display = 'none';

            // Show Success Message
            const successMsg = document.getElementById('success-message');
            successMsg.style.display = 'block';

            // Optional: Scroll to it if needed, or just let it be
        });
    }
});
