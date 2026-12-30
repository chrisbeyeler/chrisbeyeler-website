/* Essay 2027 und Prognosen: aktives Kapitel im Verzeichnis, Prompt kopieren, teilen. Ohne JS bleibt der Text vollständig lesbar. */
(function () {
    'use strict';

    // Verzeichnis: auf kleinen Bildschirmen eingeklappt starten
    var toc = document.querySelector('.e27-toc details');
    if (toc && !window.matchMedia('(min-width: 72rem)').matches) toc.removeAttribute('open');

    var links = Array.prototype.slice.call(document.querySelectorAll('.e27-toc a'));
    var chapters = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    if ('IntersectionObserver' in window) {
        var mark = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                links.forEach(function (a, i) {
                    if (chapters[i] === e.target) a.setAttribute('aria-current', 'true');
                    else a.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-20% 0px -75% 0px' });
        chapters.forEach(function (c) { if (c) mark.observe(c); });
    }

    // Rückmeldung im Knopf, danach wieder die ursprüngliche Beschriftung
    function flash(btn, text) {
        var old = btn.dataset.label || btn.textContent;
        btn.dataset.label = old;
        btn.textContent = text;
        clearTimeout(btn._t);
        btn._t = setTimeout(function () { btn.textContent = old; }, 2200);
    }
    function copy(text, btn, done) {
        navigator.clipboard.writeText(text).then(
            function () { flash(btn, done); },
            function () { flash(btn, 'Kopieren hat nicht geklappt'); }
        );
    }

    var canCopy = !!(navigator.clipboard && navigator.clipboard.writeText);
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
        if (!canCopy) return;
        btn.hidden = false;
        btn.setAttribute('aria-live', 'polite');
        btn.addEventListener('click', function () {
            copy(document.getElementById(btn.dataset.copy).textContent.trim(), btn, 'Kopiert');
        });
    });

    var share = document.querySelector('[data-share]');
    if (share && (navigator.share || canCopy)) {
        var url = document.querySelector('link[rel="canonical"]').href;
        share.hidden = false;
        share.setAttribute('aria-live', 'polite');
        share.addEventListener('click', function () {
            if (navigator.share) navigator.share({ title: document.querySelector('h1').textContent.trim(), url: url }).catch(function () {});
            else copy(url, share, 'Link kopiert');
        });
    }
})();
