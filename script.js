// Main JavaScript file
document.addEventListener('DOMContentLoaded', function() {
    // Header scroll effect
    const header = document.querySelector('custom-header').shadowRoot.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

// Smooth scrolling for anchor links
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

    // Form submission handling
    const estimateForm = document.querySelector('form');
    if (estimateForm) {
        estimateForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would normally send the form data to your backend
            alert('درخواست شما با موفقیت ثبت شد! به زودی با شما تماس خواهیم گرفت.');
            this.reset();
        });
    }

    // Add pulse animation to the main CTA button
    const mainCTA = document.querySelector('a[href="#estimate"]');
    if (mainCTA) {
        mainCTA.classList.add('pulse');
    }
});