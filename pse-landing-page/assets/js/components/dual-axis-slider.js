/**
 * Component: Dual Axis Slider (Hero Section)
 * Handles auto-play, navigation, and accessibility for the hero visuals
 */

const initDualAxisSlider = () => {
    const slider = document.querySelector('.hero__slider');
    const items = document.querySelectorAll('.hero__image-circle');

    if (!slider || items.length === 0) return;

    // Configuration
    const AUTOPLAY_DELAY = 3000;
    let autoplayTimer;
    let isActive = true;

    // Simple staggered animation for "breathing" effect
    const animateItems = () => {
        if (!isActive) return;

        items.forEach((item, index) => {
            // Apply slight random movement
            const randomX = (Math.random() - 0.5) * 10;
            const randomY = (Math.random() - 0.5) * 10;
            const scale = 1 + (Math.random() * 0.05); // 1.0 to 1.05

            item.style.transform = `translate(${randomX}px, ${randomY}px) scale(${scale})`;
        });

        autoplayTimer = setTimeout(animateItems, AUTOPLAY_DELAY);
    };

    // Pause on hover
    slider.addEventListener('mouseenter', () => {
        isActive = false;
        clearTimeout(autoplayTimer);
        // Reset transforms
        items.forEach(item => {
            item.style.transform = '';
        });
    });

    // Resume on mouse leave
    slider.addEventListener('mouseleave', () => {
        isActive = true;
        animateItems();
    });

    // Start Animation
    animateItems();
};

export default initDualAxisSlider;
