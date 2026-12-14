/* Riverdome: progressively enhanced, background-free embossed hero. */
(function () {
    'use strict';

    var stage = document.querySelector('[data-emboss-stage]');
    var control = document.querySelector('[data-emboss-control]');

    if (!stage || !control || !window.matchMedia) {
        return;
    }

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    var frame = 0;
    var pulseTimer = 0;
    var nextX = 0;
    var nextY = 0;

    function clamp(value) {
        return Math.max(-1, Math.min(1, value));
    }

    function paint() {
        frame = 0;
        control.style.setProperty('--tilt-x', (-nextY * 7) + 'deg');
        control.style.setProperty('--tilt-y', (nextX * 9) + 'deg');
        control.style.setProperty('--move-x', (nextX * 5) + 'px');
        control.style.setProperty('--move-y', (nextY * 4) + 'px');
    }

    function track(event) {
        if (reduced.matches || (event.pointerType === 'touch' && !event.isPrimary)) {
            return;
        }

        var bounds = stage.getBoundingClientRect();
        if (!bounds.width || !bounds.height) {
            return;
        }

        nextX = clamp((event.clientX - bounds.left) / bounds.width * 2 - 1);
        nextY = clamp((event.clientY - bounds.top) / bounds.height * 2 - 1);
        control.classList.add('is-tracking');

        if (!frame) {
            frame = window.requestAnimationFrame(paint);
        }
    }

    function reset() {
        if (frame) {
            window.cancelAnimationFrame(frame);
            frame = 0;
        }
        nextX = 0;
        nextY = 0;
        control.classList.remove('is-tracking');
        paint();
    }

    function activate() {
        if (reduced.matches) {
            return;
        }
        window.clearTimeout(pulseTimer);
        control.classList.remove('is-activated');
        // Restart the animation even if activated twice in quick succession.
        void control.offsetWidth;
        control.classList.add('is-activated');
        pulseTimer = window.setTimeout(function () {
            control.classList.remove('is-activated');
        }, 680);
    }

    stage.addEventListener('pointermove', track, { passive: true });
    stage.addEventListener('pointerdown', track, { passive: true });
    stage.addEventListener('pointerleave', reset);
    stage.addEventListener('pointercancel', reset);
    stage.addEventListener('pointerup', function (event) {
        if (event.pointerType !== 'mouse') {
            reset();
        }
    });
    control.addEventListener('click', activate);
    control.addEventListener('blur', reset);
    window.addEventListener('blur', reset);

    if (reduced.addEventListener) {
        reduced.addEventListener('change', reset);
    }
}());
