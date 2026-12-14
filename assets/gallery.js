'use strict';
(function () {
    var gallery = document.querySelector('[data-doc-gallery][data-program]');
    if (!gallery) return;

    var program = gallery.dataset.program;
    var folder = gallery.dataset.folder;
    var published = (window.RIVERDOME_DOCUMENTATION || [])
        .filter(function (item) {
            return item && ['foto', 'video'].includes(item.type) &&
                typeof item.src === 'string' &&
                typeof item.title === 'string';
        })
        .map(function (item) {
            return {
                type: item.type,
                category: program,
                title: item.title,
                src: folder + item.src,
                poster: item.poster ? folder + item.poster : ''
            };
        });

    function element(tag, className, content) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (content) node.textContent = content;
        return node;
    }

    function thumbnail(item) {
        var thumb = element('div', 'doc-media-thumb');
        if (item.type === 'foto' || item.poster) {
            var image = element('img');
            image.src = item.type === 'foto' ? item.src : item.poster;
            image.alt = '';
            image.loading = 'lazy';
            thumb.appendChild(image);
        }
        if (item.type === 'video') {
            var play = element('span', 'doc-play', '▶');
            play.setAttribute('aria-hidden', 'true');
            thumb.appendChild(play);
        }
        return thumb;
    }

    var grid = document.getElementById('doc-grid');
    var empty = document.getElementById('doc-empty');
    var count = document.getElementById('doc-count');
    var filterButtons = Array.from(gallery.querySelectorAll('[data-media]'));
    var dialog = document.getElementById('doc-viewer');
    var viewerMedia = document.getElementById('doc-viewer-media');
    var previous = dialog.querySelector('[data-prev]');
    var next = dialog.querySelector('[data-next]');
    var type = new URLSearchParams(location.search).get('media');
    if (!['foto', 'video'].includes(type)) type = 'semua';
    var visible = [];
    var current = 0;

    function stopMedia() {
        viewerMedia.querySelectorAll('video').forEach(function (video) {
            video.pause();
        });
        viewerMedia.replaceChildren();
    }

    function view(index) {
        if (!visible[index]) return;
        current = index;
        var item = visible[index];
        stopMedia();
        document.getElementById('doc-viewer-title').textContent = item.title;
        document.getElementById('doc-viewer-meta').textContent = item.category +
            ' · ' + item.type.toUpperCase();
        var media = element(item.type === 'video' ? 'video' : 'img');
        if (item.type === 'video') {
            media.controls = true;
            media.playsInline = true;
            media.preload = 'metadata';
            if (item.poster) media.poster = item.poster;
        } else {
            media.alt = item.title;
        }
        media.addEventListener('error', function () {
            viewerMedia.replaceChildren(element('p', 'doc-error', 'Media tidak dapat dibuka. Periksa format atau lokasi file.'));
        });
        media.src = item.src;
        viewerMedia.appendChild(media);
        previous.disabled = index === 0;
        next.disabled = index === visible.length - 1;
        document.getElementById('doc-viewer-count').textContent = (index + 1) + ' / ' + visible.length;
        if (!dialog.open) {
            if (typeof dialog.showModal === 'function') dialog.showModal();
            else dialog.setAttribute('open', '');
        }
    }

    function closeViewer() {
        stopMedia();
        if (typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
    }

    function render() {
        visible = published.filter(function (item) {
            return type === 'semua' || item.type === type;
        });
        grid.replaceChildren();
        visible.forEach(function (item, index) {
            var card = element('button', 'doc-media-card');
            card.type = 'button';
            card.setAttribute('aria-label', 'Buka ' + item.title);
            card.appendChild(thumbnail(item));
            var copy = element('div', 'doc-tile-copy');
            copy.appendChild(element('span', 'meta', item.category + ' · ' +
                item.type.toUpperCase()));
            copy.appendChild(element('h3', '', item.title));
            card.appendChild(copy);
            card.addEventListener('click', function () { view(index); });
            grid.appendChild(card);
        });
        count.textContent = visible.length + ' dokumentasi';
        empty.hidden = visible.length > 0;
        filterButtons.forEach(function (button) {
            button.setAttribute('aria-pressed', String(button.dataset.media === type));
        });
    }

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            type = button.dataset.media;
            render();
        });
    });
    dialog.querySelector('[data-close]').addEventListener('click', closeViewer);
    previous.addEventListener('click', function () { view(current - 1); });
    next.addEventListener('click', function () { view(current + 1); });
    dialog.addEventListener('close', stopMedia);
    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) {
            var bounds = dialog.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right ||
                event.clientY < bounds.top || event.clientY > bounds.bottom) closeViewer();
        }
    });
    dialog.addEventListener('keydown', function (event) {
        if (event.target.tagName === 'VIDEO') return;
        if (event.key === 'ArrowLeft' && current > 0) view(current - 1);
        if (event.key === 'ArrowRight' && current < visible.length - 1) view(current + 1);
    });
    render();
})();
