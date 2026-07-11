(function () {
    'use strict';

    var DEFAULT_HOST = 'https://webaccessbar.vercel.app';
    var host = /^https?:$/.test(window.location.protocol)
        ? window.location.origin
        : DEFAULT_HOST;

    document.querySelectorAll('code').forEach(function (el) {
        if (el.textContent.indexOf(DEFAULT_HOST) !== -1) {
            el.textContent = el.textContent.split(DEFAULT_HOST).join(host);
        }
        if (el.textContent.indexOf('{host}') !== -1) {
            el.textContent = el.textContent.replace(/\{host\}/g, host);
        }
    });

    var sections = document.querySelectorAll('.animate-section');
    if (!sections.length) return;

    sections.forEach(function (section) {
        section.querySelectorAll('.animate-item').forEach(function (item, index) {
            item.style.setProperty('--animate-delay', Math.min(index * 55, 440) + 'ms');
        });
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        sections.forEach(function (section) {
            section.classList.add('is-visible');
        });
        return;
    }

    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    sections.forEach(function (section) {
        observer.observe(section);
    });
})();
