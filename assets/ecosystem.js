/* Progressive enhancement: all descriptions are available without JavaScript. */
(function () {
  'use strict';

  var root = document.querySelector('[data-ecosystem]');
  if (!root) {
    return;
  }

  var nodes = Array.prototype.slice.call(root.querySelectorAll('[data-node]'));
  var details = Array.prototype.slice.call(root.querySelectorAll('[data-detail]'));
  var edges = Array.prototype.slice.call(root.querySelectorAll('[data-edge]'));
  var status = root.querySelector('[data-eco-status]');
  var active = '';

  function select(key, scrollToDetail) {
    var selected = details.find(function (detail) {
      return detail.dataset.detail === key;
    });

    if (!selected) {
      return;
    }

    active = key;
    nodes.forEach(function (node) {
      var isActive = node.dataset.node === key;
      node.classList.toggle('is-active', isActive);
      if (isActive) {
        node.setAttribute('aria-current', 'true');
      } else {
        node.removeAttribute('aria-current');
      }
    });

    details.forEach(function (detail) {
      detail.hidden = detail !== selected;
    });

    edges.forEach(function (edge) {
      edge.classList.toggle('is-active', edge.dataset.edge === key);
    });

    status.textContent = 'Unsur terpilih: ' + selected.querySelector('h3').textContent;

    if (scrollToDetail && window.matchMedia('(max-width: 1139px)').matches) {
      var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      selected.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }

  nodes.forEach(function (node, index) {
    node.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      select(node.dataset.node, true);
    });

    node.addEventListener('keydown', function (event) {
      var offset = 0;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        offset = 1;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        offset = -1;
      } else {
        return;
      }
      event.preventDefault();
      var next = nodes[(index + offset + nodes.length) % nodes.length];
      next.focus();
      select(next.dataset.node, false);
    });
  });

  function selectFromHash() {
    var key = window.location.hash.replace('#eco-detail-', '');
    var match = details.some(function (detail) {
      return detail.dataset.detail === key;
    });
    select(match ? key : (active || 'edukasi'), false);
  }

  window.addEventListener('hashchange', selectFromHash);
  selectFromHash();
}());
