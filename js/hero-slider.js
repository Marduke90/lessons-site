/* ==========================================
   ФОНОВЫЙ СЛАЙДЕР С АНИМАЦИЕЙ «ШТОРКИ»
   ========================================== */

(function () {
  'use strict';

  var slider = document.getElementById('hero-slider');
  if (!slider) return;

  var slides = Array.prototype.slice.call(slider.querySelectorAll('.hero__slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('#hero-slider-dots .hero__dot'));

  if (slides.length < 2) return;

  var current = 0;
  var animating = false;
  var INTERVAL = 5500; // 5.5 секунд между перелистываниями
  var timer = null;

  /* Переход к нужному слайду */
  function goToSlide(index) {
    if (animating || index === current) return;
    if (index < 0 || index >= slides.length) return;

    animating = true;

    var next = slides[index];
    var prev = slides[current];

    // Подготовка входящего слайда
    next.classList.add('hero__slide--entering');

    function finish() {
      next.classList.remove('hero__slide--entering');
      next.classList.add('hero__slide--active');
      prev.classList.remove('hero__slide--active');
      current = index;
      animating = false;

      updateDots();
      restartTimer();
    }

    // Ждём завершения анимации шторки (1.1 сек)
    var done = false;
    next.addEventListener('animationend', function onEnd(e) {
      if (e.target !== next || done) return;
      done = true;
      next.removeEventListener('animationend', onEnd);
      finish();
    });

    // Fallback, если animationend не сработал
    setTimeout(function () {
      if (done) return;
      done = true;
      finish();
    }, 1300);
  }

  function nextSlide() {
    goToSlide((current + 1) % slides.length);
  }

  function updateDots() {
    dots.forEach(function (dot, i) {
      dot.classList.toggle('hero__dot--active', i === current);
    });
  }

  function restartTimer() {
    if (timer) clearInterval(timer);
    timer = setInterval(nextSlide, INTERVAL);
  }

  function stopTimer() {
    if (timer) clearInterval(timer);
  }

  /* Глобальная функция для кнопок-индикаторов */
  window.goToHeroSlide = function (index) {
    goToSlide(index);
  };

  /* Слайдер работает постоянно, независимо от фокуса и наведения */
  // Ранее пауза при наведении останавливала перелистывание,
  // пока курсор находится на первом экране — это было неудобно

  /* Запуск + страховка на случай, если таймер не стартовал */
  restartTimer();

  window.addEventListener('load', function () {
    restartTimer();
  });
})();
