/**
 * Component: School Cards Slider (Mobile)
 * Handles swipe gestures and pagination for mobile view
 */

const initSchoolSlider = () => {
    const container = document.querySelector('.school-cards__grid');
    const dots = document.querySelectorAll('.school-cards__dot');

    if (!container || dots.length === 0) return;

    // Update active dot on scroll
    const updateDots = () => {
        // Calculate current slide index based on scroll position
        const scrollPosition = container.scrollLeft;
        const cardWidth = container.offsetWidth;
        const activeIndex = Math.round(scrollPosition / cardWidth);

        dots.forEach((dot, index) => {
            if (index === activeIndex) {
                dot.classList.add('school-cards__dot--active');
                dot.setAttribute('aria-current', 'true');
            } else {
                dot.classList.remove('school-cards__dot--active');
                dot.removeAttribute('aria-current');
            }
        });
    };

    // Debounce scroll event
    let scrollTimeout;
    container.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(updateDots, 50);
    });

    // Click handler for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const cardWidth = container.offsetWidth; // Or calculate actual card width + gap
            // In CSS grid, items might be slightly different logic but scrollLeft works for scroll-snap

            // For more precise scrolling if gaps are involved
            const cards = container.querySelectorAll('.school-card');
            if (cards[index]) {
                cards[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
            }
        });
    });

    // Initial check
    updateDots();
};

export default initSchoolSlider;
