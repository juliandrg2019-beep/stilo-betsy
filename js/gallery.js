/* ===================================================
   STILO BETSY — Gallery / Portfolio Filter
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const grid = document.getElementById('portfolioGrid');

    if (!filterBtns.length || !portfolioItems.length) return;

    // --- Filter Logic ---
    function filterPortfolio(filter) {
        portfolioItems.forEach(item => {
            const cat = item.dataset.category;
            const show = filter === 'all' || cat === filter;

            if (show) {
                item.style.display = '';
                // Trigger reflow so transition runs
                requestAnimationFrame(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                    item.style.visibility = 'visible';
                });
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.92)';
                setTimeout(() => {
                    if (item.style.opacity === '0') {
                        item.style.display = 'none';
                    }
                }, 400);
            }
        });
    }

    // --- Button Click Handler ---
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            filterPortfolio(filter);

            // GSAP re-animate visible items
            if (typeof gsap !== 'undefined') {
                const visibleItems = [...portfolioItems].filter(
                    item => filter === 'all' || item.dataset.category === filter
                );
                gsap.from(visibleItems, {
                    opacity: 0,
                    y: 30,
                    scale: 0.95,
                    stagger: 0.08,
                    duration: 0.5,
                    ease: 'power2.out',
                    clearProps: 'all'
                });
            }
        });
    });

    // --- Initial state ---
    filterPortfolio('all');

});
