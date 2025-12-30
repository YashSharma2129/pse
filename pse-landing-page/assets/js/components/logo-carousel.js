const initLogoCarousel = () => {
    const tracks = document.querySelectorAll('.school-logos__track');

    if (tracks.length === 0) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateAnimationState = () => {
        const isReduced = mediaQuery.matches;

        tracks.forEach(track => {
            const row = track.querySelector('.school-logos__row');
            if (isReduced) {
                row.style.animation = 'none';
                row.style.flexWrap = 'wrap';
                row.style.justifyContent = 'center';
            } else {
                row.style.animation = ''; // Revert to CSS definition
                row.style.flexWrap = '';
                row.style.justifyContent = '';
            }
        });
    };

    // Initial state
    updateAnimationState();

    // Listen for preference changes
    mediaQuery.addEventListener('change', updateAnimationState);

    // Keyboard Accessibility: Pause on focus within
    tracks.forEach(track => {
        track.addEventListener('focusin', () => {
            track.querySelectorAll('.school-logos__row').forEach(row => {
                row.style.animationPlayState = 'paused';
            });
        });

        track.addEventListener('focusout', () => {
            track.querySelectorAll('.school-logos__row').forEach(row => {
                row.style.animationPlayState = 'running';
            });
        });
    });
};

export default initLogoCarousel;
