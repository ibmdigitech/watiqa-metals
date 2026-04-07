/**
 * Al Wathiqa Metal Works LLC - Main JS
 * Handles Smooth Scrolling support and Scroll-Reveal animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal functionality using Intersection Observer
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const startCounter = (el) => {
        if (el.classList.contains('animated')) return;
        el.classList.add('animated');
        
        const target = parseFloat(el.getAttribute('data-target'));
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000;
        const startTime = performance.now();
        let lastValue = 0;

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easing = 1 - Math.pow(1 - progress, 3);
            const currentCount = Math.floor(easing * target);
            
            // Only update if value changed (prevents blinking)
            if (currentCount !== lastValue) {
                lastValue = currentCount;
                el.innerText = currentCount.toLocaleString() + suffix;
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };
        requestAnimationFrame(update);
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Animate counters if present
                const counter = entry.target.querySelector('.stat-number');
                if (counter) {
                    setTimeout(() => startCounter(counter), 300);
                }
                
                // If the section itself is the counter container
                if (entry.target.classList.contains('stat-number')) {
                    setTimeout(() => startCounter(entry.target), 300);
                }
                
                // Animate circle progress
                const circles = entry.target.querySelectorAll('.circle-progress');
                circles.forEach(circle => {
                    if (!circle.classList.contains('animated')) {
                        circle.classList.add('animated');
                        const target = parseInt(circle.getAttribute('data-target'));
                        const numberEl = circle.querySelector('.circle-number');
                        const progressCircle = circle.querySelector('.progress');
                        const circumference = 283;
                        const offset = circumference - (target / 100) * circumference;
                        
                        setTimeout(() => {
                            progressCircle.style.strokeDashoffset = offset;
                            let count = 0;
                            const anim = setInterval(() => {
                                count += 2;
                                if (count >= target) {
                                    count = target;
                                    clearInterval(anim);
                                }
                                numberEl.textContent = count + '%';
                            }, 40);
                        }, 300);
                    }
                });
                
                // Animate year counter
                const yearEl = entry.target.querySelector('.stat-year');
                if (yearEl && !yearEl.classList.contains('animated')) {
                    yearEl.classList.add('animated');
                    const target = parseInt(yearEl.getAttribute('data-target'));
                    setTimeout(() => {
                        let year = 2024;
                        const anim = setInterval(() => {
                            year += 2;
                            if (year >= target) {
                                year = target;
                                clearInterval(anim);
                            }
                            yearEl.textContent = year;
                        }, 50);
                    }, 300);
                }
            }
        });
    }, observerOptions);

    // Initialize observers
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    document.querySelectorAll('.stat-number').forEach(el => revealObserver.observe(el));
    document.querySelectorAll('.circle-progress, .stat-year').forEach(el => revealObserver.observe(el));

    // Smooth scroll for anchor links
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

    // Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});
