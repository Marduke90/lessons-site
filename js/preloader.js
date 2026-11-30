/* ==========================================
   ПРЕЛОАДЕР — управление загрузкой
   ========================================== */

(function () {
  'use strict';

  var preloader = document.getElementById('preloader');
  var bar = document.getElementById('preloader-bar');
  var percent = document.getElementById('preloader-percent');

  if (!preloader) return;

  var progress = 0;
  var timer = null;
  var finished = false;

  /* Плавно доводим шкалу до ~90%, пока идёт загрузка */
  function startFakeProgress() {
    timer = setInterval(function () {
      if (finished) return;

      // Замедление по мере приближения к 90%
      var remaining = 90 - progress;
      var step = Math.max(0.6, remaining * 0.08);
      progress = Math.min(90, progress + step);
      updateProgress(progress);
    }, 180);
  }

  function updateProgress(value) {
    var rounded = Math.round(value);
    if (bar) bar.style.width = rounded + '%';
    if (percent) percent.textContent = rounded + '%';
  }

  /* Скрытие прелоадера */
  function hidePreloader() {
    if (finished) return;
    finished = true;

    if (timer) clearInterval(timer);
    updateProgress(100);

    // Небольшая пауза, чтобы пользователь увидел 100%
    setTimeout(function () {
      preloader.classList.add('hidden');

      // Полностью убираем из DOM после завершения анимации
      setTimeout(function () {
        if (preloader.parentNode) {
          preloader.parentNode.removeChild(preloader);
        }
      }, 700);
    }, 250);
  }

  /* Запуск */
  startFakeProgress();

  // Скрываем, когда страница полностью загружена
  if (document.readyState === 'complete') {
    hidePreloader();
  } else {
    window.addEventListener('load', hidePreloader);
  }

  // Защита: если внешние ресурсы «зависли», всё равно показываем сайт
  setTimeout(hidePreloader, 4000);
})();
