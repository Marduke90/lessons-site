/* ==========================================
   ВСПЛЫВАЮЩАЯ КАРТОЧКА СКИДКИ + ФЕЙЕРВЕРК
   ========================================== */

(function () {
  'use strict';

  var POPUP_DELAY = 5000; // 1 минута после загрузки страницы

  var canvas = document.getElementById('confetti-canvas');
  var modal = document.getElementById('modal-discount');
  var animationId = null;
  var particles = [];
  var popupShown = false;
  var startedAt = Date.now();

  /* ---------- Показ окна ---------- */
  function showDiscountPopup() {
    if (!modal || popupShown) return;
    popupShown = true;

    console.log('[ЭкоСтрой] Окно со скидкой показано через ' + Math.round((Date.now() - startedAt) / 1000) + ' сек.');

    // Показываем при каждой загрузке страницы (без блокировки по сессии)
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    launchConfetti();

    if (typeof ym !== 'undefined') {
      ym('XXXXXXXX', 'reachGoal', 'discount_popup_show');
    }
  }

  /* ---------- Закрытие ---------- */
  window.closeDiscountPopup = function () {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
    stopConfetti();
  };

  /* ---------- Кнопка "Забрать скидку" ---------- */
  window.claimDiscount = function () {
    closeDiscountPopup();

    if (typeof openModal === 'function') {
      openModal('callback');
    }

    if (typeof ym !== 'undefined') {
      ym('XXXXXXXX', 'reachGoal', 'discount_popup_claim');
    }
  };

  /* ---------- Конфетти / фейерверк ---------- */
  function launchConfetti() {
    if (!canvas) return;

    // Отключаем анимацию для пользователей с prefers-reduced-motion
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    var ctx = canvas.getContext('2d');
    var width = canvas.width = window.innerWidth;
    var height = canvas.height = window.innerHeight;

    var colors = [
      '#8B6F47', '#D4A574', '#A58B6F', '#FFD97A',
      '#4CAF50', '#FF9800', '#F44336', '#2196F3', '#FFFFFF'
    ];

    particles = [];

    // Два "фонтана" из нижних углов + centralized взрыв
    var sources = [
      { x: width * 0.15, y: height + 20, spread: 9, power: 16 },
      { x: width * 0.85, y: height + 20, spread: 9, power: 16 },
      { x: width * 0.5, y: height * 0.72, spread: 11, power: 13 }
    ];

    sources.forEach(function (source) {
      for (var i = 0; i < 70; i++) {
        var angle = -Math.PI / 2 + (Math.random() - 0.5) * (source.spread * 0.35);
        var speed = source.power * (0.6 + Math.random() * 0.8);
        var isStreamer = Math.random() > 0.45; // лента или искра

        particles.push({
          x: source.x + (Math.random() - 0.5) * 40,
          y: source.y,
          vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 4,
          vy: Math.sin(angle) * speed,
          gravity: 0.22 + Math.random() * 0.12,
          drag: 0.992,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.25,
          size: isStreamer ? 5 + Math.random() * 5 : 3 + Math.random() * 4,
          length: isStreamer ? 12 + Math.random() * 14 : 0,
          color: colors[Math.floor(Math.random() * colors.length)],
          streamer: isStreamer,
          life: 1,
          decay: 0.003 + Math.random() * 0.004
        });
      }
    });

    if (animationId) cancelAnimationFrame(animationId);

    function frame() {
      ctx.clearRect(0, 0, width, height);

      var alive = 0;

      particles.forEach(function (p) {
        if (p.life <= 0) return;

        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.spin;
        p.life -= p.decay;

        if (p.y > height + 50) p.life = 0;
        if (p.life <= 0) return;

        alive++;
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life * 1.5);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.streamer) {
          // мишура — узкая лента
          ctx.fillRect(-p.size / 2, -p.length / 2, p.size, p.length);
        } else {
          // конфетти — квадратик/искра
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        }

        ctx.restore();
      });

      if (alive > 0) {
        animationId = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
        animationId = null;
      }
    }

    animationId = requestAnimationFrame(frame);
  }

  function stopConfetti() {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
    particles = [];
    if (canvas && canvas.getContext) {
      canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  /* ---------- Перезапуск фейерверка при изменении размера окна ---------- */
  window.addEventListener('resize', function () {
    if (modal && modal.classList.contains('active')) {
      stopConfetti();
      launchConfetti();
    }
  });

  /* ---------- Запуск таймера (с несколькими страховками) ---------- */
  function init() {
    setTimeout(function () {
      if (!popupShown) showDiscountPopup();
    }, POPUP_DELAY);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Страховка 1: если DOMContentLoaded не сработал
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (!popupShown) showDiscountPopup();
    }, POPUP_DELAY);
  });

  // Страховка 2: периодическая проверка (на случай сброса таймеров)
  setInterval(function () {
    if (!popupShown && Date.now() - startedAt >= POPUP_DELAY) {
      showDiscountPopup();
    }
  }, 10000);
})();
