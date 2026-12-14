'use strict';
// Progressive enhancement: native page links remain the navigation mechanism.
(function () {
    var nav = document.getElementById('nav');
    var menu = document.querySelector('.menu-toggle');
    if (nav && menu) {
        nav.classList.add('enhanced');
        menu.hidden = false;
        function setMenu(open) {
            menu.setAttribute('aria-expanded', String(open));
            nav.classList.toggle('open', open);
            menu.querySelector('.sr').textContent = open ? 'Tutup menu' : 'Buka menu';
        }
        menu.addEventListener('click', function () {
            setMenu(menu.getAttribute('aria-expanded') !== 'true');
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
                setMenu(false);
                menu.focus();
            }
        });
        document.addEventListener('click', function (e) {
            if (!nav.contains(e.target) && !menu.contains(e.target))
                setMenu(false);
        });
        window.addEventListener('resize', function () {
            if (window.innerWidth > 850)
                setMenu(false);
        });
    }
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.remove('pending');
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.08
        });
        document.querySelectorAll('.reveal').forEach(function (el) {
            if (el.getBoundingClientRect().top > window.innerHeight)
                el.classList.add('pending');
            observer.observe(el);
        });
    }
    var list = document.getElementById('program-list');
    if (list) {
        var search = document.getElementById('program-search');
        var filters = Array.from(document.querySelectorAll('.filter'));
        var cards = Array.from(list.querySelectorAll('.program-card'));
        var selected = 'Semua';
        function render() {
            var query = search.value.trim().toLocaleLowerCase('id');
            var count = 0;
            cards.forEach(function (card) {
                var match = (selected === 'Semua' || card.dataset.category === selected) && card.dataset.search.toLocaleLowerCase('id').includes(query);
                card.hidden = !match;
                if (match) {
                    count++;
                    card.classList.remove('pending');
                }
            });
            document.getElementById('result-count').textContent = count + ' kategori';
            document.getElementById('empty').hidden = count !== 0;
            filters.forEach(function (button) {
                button.setAttribute('aria-pressed', String(button.dataset.filter === selected));
            });
        }
        filters.forEach(function (button) {
            button.addEventListener('click', function () {
                selected = button.dataset.filter;
                render();
            });
        });
        search.addEventListener('input', render);
        document.getElementById('reset-filter').addEventListener('click', function () {
            selected = 'Semua';
            search.value = '';
            render();
            filters[0].focus();
        });
        render();
    }
    var form = document.getElementById('contact-form');
    if (!form)
        return;
    var key = 'riverdome.collaboration.v1';
    var status = document.getElementById('form-status');
    var interest = document.getElementById('interest');
    var message = document.getElementById('message');
    function tell(value) {
        status.textContent = value;
    }
    function chars() {
        document.getElementById('char-count').textContent = message.value.length + ' / 2000';
    }
    function data() {
        return {
            name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), interest: interest.value, message: message.value.trim()
        };
    }
    function text() {
        var d = data();
        return 'RIVERDOME CREATIVE HUB — Pesan kolaborasi\nNama: ' + d.name + '\nEmail: ' + d.email + '\nMinat: ' + interest.options[interest.selectedIndex].text + '\n\n' + d.message + '\n\nPesan ini belum dikirim ke Riverdome.\n';
    }
    function valid() {
        if (!form.reportValidity())
            return false;
        if (!data().name || !data().message) {
            tell('Nama dan pesan tidak boleh hanya berisi spasi.');
            return false;
        }
        return true;
    }
    function allowed(value) {
        return Array.from(interest.options).some(function (option) {
            return option.value === value;
        });
    }
    try {
        var saved = JSON.parse(localStorage.getItem(key) || 'null');
        if (saved && typeof saved === 'object') {
            ['name', 'email', 'message'].forEach(function (field) {
                if (typeof saved[field] === 'string')
                    form.elements[field].value = saved[field].slice(0, form.elements[field].maxLength);
            });
            if (allowed(saved.interest))
                interest.value = saved.interest;
            tell('Draf lokal dipulihkan.');
        }
    }
    catch (error) {
        /* unavailable storage must not disable the form */
    }
    var requested = new URLSearchParams(window.location.search).get('interest');
    if (allowed(requested))
        interest.value = requested;
    chars();
    message.addEventListener('input', chars);
    document.getElementById('save-draft').addEventListener('click', function () {
        try {
            localStorage.setItem(key, JSON.stringify(data()));
            tell('Draf tersimpan di browser ini.');
        }
        catch (error) {
            tell('Penyimpanan lokal tidak tersedia. Gunakan Unduh pesan.');
        }
    });
    document.getElementById('clear-draft').addEventListener('click', function () {
        try {
            localStorage.removeItem(key);
            form.reset();
            if (allowed(requested))
                interest.value = requested;
            chars();
            tell('Draf lokal dan isian dihapus.');
        }
        catch (error) {
            tell('Draf tidak dapat dihapus dari penyimpanan browser.');
        }
    });
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!valid())
            return;
        var url = URL.createObjectURL(new Blob([text()], {
            type: 'text/plain;charset=utf-8'
        }));
        var a = document.createElement('a');
        a.href = url;
        a.download = 'Riverdome-Pesan-Kolaborasi.txt';
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(function () {
            URL.revokeObjectURL(url);
        }, 1000);
        tell('File pesan disiapkan untuk diunduh. Belum ada pesan yang dikirim.');
    });
    document.getElementById('copy-message').addEventListener('click', function () {
        if (!valid())
            return;
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text()).then(function () {
                tell('Pesan disalin.');
            }, function () {
                tell('Akses clipboard ditolak. Gunakan Unduh pesan.');
            });
        }
        else {
            tell('Clipboard tidak tersedia di konteks ini. Gunakan Unduh pesan.');
        }
    });
}());
