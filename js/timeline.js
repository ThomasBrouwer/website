function initializeScrollAnimations() {
    const items = document.querySelectorAll('.timeline-item, .help-card');
    const revealAll = () => items.forEach((el) => el.classList.add('visible'));

    // If IntersectionObserver isn't available, or the page is rendered in a
    // hidden/background context (e.g. a preview pane or a tab opened in the
    // background) where intersection callbacks never fire, just show everything.
    // This guarantees content is never left stuck at opacity: 0.
    if (!('IntersectionObserver' in window) || document.hidden) {
        revealAll();
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1  // Trigger when 10% of the item is visible
    });

    items.forEach((item) => observer.observe(item));

    // Safety net: if the observer somehow never fires, reveal everything so
    // content can't be permanently invisible.
    setTimeout(revealAll, 2000);
}

// Initialize when the document is loaded
document.addEventListener('DOMContentLoaded', initializeScrollAnimations);
