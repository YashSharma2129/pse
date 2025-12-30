const initReducedMotion = () => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleMotionChange = (e) => {
        if (e.matches) {
            document.body.classList.add('reduce-motion');
            document.querySelectorAll('video').forEach(vid => vid.pause());
            document.querySelectorAll('[data-animation]').forEach(el => {
                el.style.animation = 'none';
            });
        } else {
            document.body.classList.remove('reduce-motion');
            document.querySelectorAll('[data-animation]').forEach(el => {
                el.style.animation = '';
            });
        }
    };

    handleMotionChange(mediaQuery);

    mediaQuery.addEventListener('change', handleMotionChange);

    return {
        prefersReducedMotion: () => mediaQuery.matches
    };
};

export default initReducedMotion;
