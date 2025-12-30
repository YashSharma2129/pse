/**
 * Utility: Accessibility Helpers
 * Handles keyboard navigation, reduced motion, and focus management
 */

const initAccessibility = () => {
    // Handle 'Skip to content' link
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = skipLink.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            if (target) {
                target.setAttribute('tabindex', '-1');
                target.focus();
            }
        });
    }

    // Add focus-visible class for custom focus styles logic
    // This serves as a fallback for browsers that don't support :focus-visible natively
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('user-is-tabbing');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('user-is-tabbing');
    });

    // Handle ARIA live regions for dynamic content
    window.announceToScreenReader = (message, priority = 'polite') => {
        let alert = document.getElementById('a11y-announcer');
        if (!alert) {
            alert = document.createElement('div');
            alert.id = 'a11y-announcer';
            alert.setAttribute('aria-live', priority);
            alert.classList.add('sr-only');
            document.body.appendChild(alert);
        }
        alert.textContent = message;
    };
};

export default initAccessibility;
