/* ==========================================================================
   Шиномонтажная мастерская на Сумской — интерактив демо-сайта
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------- Мобильное меню ---------------------- */
  function initMenu() {
    var burger = document.querySelector('.burger');
    var menu = document.getElementById('mobileMenu');
    if (!burger || !menu) return;

    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('is-open', !open);
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        burger.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
      }
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        burger.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
        burger.focus();
      }
    });
  }

  /* ---------------------- Закрыть демо-плашку ---------------------- */
  function initDemoBar() {
    var bar = document.querySelector('.demo-bar');
    var btn = document.querySelector('.demo-bar__close');
    if (!bar || !btn) return;
    btn.addEventListener('click', function () {
      bar.style.display = 'none';
    });
  }

  /* ---------------------- Табы прайса ---------------------- */
  function initPriceTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.price-tab'));
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-target');
        tabs.forEach(function (t) {
          t.setAttribute('aria-selected', String(t === tab));
        });
        document.querySelectorAll('.price-group').forEach(function (g) {
          g.classList.toggle('is-active', g.id === target);
        });
      });
    });
  }

  /* ---------------------- Часы работы: сегодня ---------------------- */
  function initToday() {
    var table = document.querySelector('.hours-table');
    if (!table) return;
    var idx = new Date().getDay(); // 0 = Вс
    var map = { 0: 6, 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 }; // к порядку Пн..Вс
    var row = table.querySelectorAll('tbody tr')[map[idx]];
    if (row) row.classList.add('is-today');
  }

  /* ---------------------- Маска телефона ---------------------- */
  function maskPhone(input) {
    input.addEventListener('input', function () {
      var digits = input.value.replace(/\D/g, '');
      if (digits.startsWith('8')) digits = '7' + digits.slice(1);
      if (!digits.startsWith('7')) digits = '7' + digits;
      digits = digits.slice(0, 11);

      var out = '+7';
      if (digits.length > 1) out += ' (' + digits.slice(1, 4);
      if (digits.length >= 4) out += ') ' + digits.slice(4, 7);
      if (digits.length >= 7) out += '-' + digits.slice(7, 9);
      if (digits.length >= 9) out += '-' + digits.slice(9, 11);
      input.value = out;
    });
  }

  /* ---------------------- Валидация и отправка форм ---------------------- */
  function initForms() {
    document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
      var phone = form.querySelector('input[type="tel"]');
      if (phone) maskPhone(phone);

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = true;

        form.querySelectorAll('[required]').forEach(function (el) {
          var field = el.closest('.field');
          var valid = el.type === 'checkbox' ? el.checked : String(el.value).trim().length > 0;
          if (valid && el.type === 'tel') {
            valid = el.value.replace(/\D/g, '').length === 11;
          }
          if (field) field.classList.toggle('is-error', !valid);
          if (!valid) ok = false;
        });

        if (!ok) {
          var firstErr = form.querySelector('.field.is-error input, .field.is-error select');
          if (firstErr) firstErr.focus();
          return;
        }

        var success = form.parentElement.querySelector('.form-success');
        form.style.display = 'none';
        if (success) {
          success.classList.add('is-visible');
          success.setAttribute('tabindex', '-1');
          success.focus();
        }
      });

      form.querySelectorAll('input, select, textarea').forEach(function (el) {
        el.addEventListener('input', function () {
          var field = el.closest('.field');
          if (field) field.classList.remove('is-error');
        });
      });
    });
  }

  /* ---------------------- Появление при скролле ---------------------- */
  function initReveal() {
    var items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---------------------- Год в подвале ---------------------- */
  function initYear() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------------------- Запуск ---------------------- */
  function boot() {
    initMenu();
    initDemoBar();
    initPriceTabs();
    initToday();
    initForms();
    initReveal();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
