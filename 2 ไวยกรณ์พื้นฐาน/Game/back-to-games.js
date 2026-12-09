(function initGrammarBackToGames() {
  'use strict';

  function attachButton() {
    var teacher = document.getElementById('teacher');
    if (!teacher) return;
    if (teacher.querySelector('.grammar-hub-back')) return;

    var link = document.createElement('a');
    link.href = '../index.html';
    link.className = 'tbtn grammar-hub-back';
    link.style.textDecoration = 'none';
    link.style.color = 'inherit';
    link.setAttribute('aria-label', 'กลับหน้าเลือกเกม');
    link.setAttribute('draggable', 'false');
    link.textContent = '⬅ เลือกเกม';

    link.addEventListener('pointerdown', function () {
      link.classList.add('pressed');
    });
    var release = function () {
      link.classList.remove('pressed');
    };
    link.addEventListener('pointerup', release);
    link.addEventListener('pointercancel', release);
    link.addEventListener('pointerleave', release);

    teacher.insertBefore(link, teacher.firstChild);
  }

  function init() {
    attachButton();
    var target = document.getElementById('app') || document.body;
    if (!target || typeof MutationObserver === 'undefined') return;
    var observer = new MutationObserver(function () {
      attachButton();
    });
    observer.observe(target, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
