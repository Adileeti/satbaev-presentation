/* =============================================
   PRESENTATION JS — ҚАНЫШ СӘТБАЕВ
   ============================================= */

(function () {
    'use strict';

    const TOTAL_SLIDES = 11;
    let current = 1;
    let animating = false;

    // DOM refs
    const slides = document.querySelectorAll('.slide');
    const progressFill = document.getElementById('progressFill');
    const slideCounter = document.getElementById('slideCounter');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const shortcutsHint = document.getElementById('shortcutsHint');

    // ——— Init ———
    function init() {
        updateUI();
        createParticles('particles1');
        createParticles('particles11');
        setupKeyboard();
        setupTouch();
        setupClicks();

        // Hide shortcuts hint after 4s
        setTimeout(() => {
            if (shortcutsHint) shortcutsHint.style.opacity = '0';
        }, 4000);
    }

    // ——— Navigate ———
    function goTo(n) {
        if (animating || n < 1 || n > TOTAL_SLIDES || n === current) return;
        animating = true;

        const oldSlide = slides[current - 1];
        const newSlide = slides[n - 1];
        const direction = n > current ? 1 : -1;

        // Exit old slide
        oldSlide.classList.remove('active');
        oldSlide.style.transform = `translateX(${-40 * direction}px)`;
        oldSlide.style.opacity = '0';

        // Reset new slide — clear any leftover inline styles
        newSlide.style.visibility = 'visible';
        newSlide.style.transform = `translateX(${40 * direction}px)`;
        newSlide.style.opacity = '0';
        newSlide.classList.add('active');

        // Force reflow for animation
        void newSlide.offsetWidth;
        newSlide.style.transform = 'translateX(0)';
        newSlide.style.opacity = '1';

        current = n;
        updateUI();

        setTimeout(() => {
            // Hide old slide and clean up its inline styles
            oldSlide.style.visibility = 'hidden';
            oldSlide.style.transform = '';
            oldSlide.style.opacity = '';
            animating = false;
        }, 700);
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    // ——— UI Update ———
    function updateUI() {
        const pct = (current / TOTAL_SLIDES) * 100;
        progressFill.style.width = pct + '%';
        slideCounter.textContent = current + ' / ' + TOTAL_SLIDES;
        prevBtn.disabled = current === 1;
        nextBtn.disabled = current === TOTAL_SLIDES;
    }

    // ——— Particles ———
    function createParticles(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        for (let i = 0; i < 30; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            const size = Math.random() * 4 + 1;
            p.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 6}s;
                animation-duration: ${4 + Math.random() * 4}s;
            `;
            container.appendChild(p);
        }
    }

    // ——— Keyboard ———
    function setupKeyboard() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                e.preventDefault();
                next();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prev();
            }
        });
    }

    // ——— Touch (swipe) ———
    function setupTouch() {
        let startX = 0;
        let startY = 0;

        document.addEventListener('touchstart', (e) => {
            startX = e.changedTouches[0].screenX;
            startY = e.changedTouches[0].screenY;
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            const dx = e.changedTouches[0].screenX - startX;
            const dy = e.changedTouches[0].screenY - startY;
            if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
                dx < 0 ? next() : prev();
            }
        }, { passive: true });
    }

    // ——— Button Clicks ———
    function setupClicks() {
        prevBtn.addEventListener('click', prev);
        nextBtn.addEventListener('click', next);
    }

    // ——— Start ———
    document.addEventListener('DOMContentLoaded', init);
})();
