/* ==========================================
   MAIN.JS - Основной JavaScript функционал
   ========================================== */

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
  initStickyHeader();
  initMobileMenu();
  initSmoothScroll();
  initScrollToTop();
  initProjectFilters();
  initCountdownTimer();
  initStickyStack();
  initFAQ();
  initFormValidation();
  initYandexMetrika();
});

/* ==========================================
   ЛИПКАЯ ШАПКА
   ========================================== */

function initStickyHeader() {
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }

    // Скрыть шапку при прокрутке вниз, показать при прокрутке вверх
    if (currentScroll > lastScroll && currentScroll > 500) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
  });
}

/* ==========================================
   МОБИЛЬНОЕ МЕНЮ
   ========================================== */

function toggleMobileMenu() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const body = document.body;

  burger.classList.toggle('active');
  nav.classList.toggle('active');
  body.classList.toggle('menu-open');
}

function initMobileMenu() {
  // Закрыть меню при клике на ссылку
  const navLinks = document.querySelectorAll('.nav-menu a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        toggleMobileMenu();
      }
    });
  });

  // Закрыть меню при изменении размера окна
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      const burger = document.getElementById('burger');
      const nav = document.getElementById('nav');
      const body = document.body;

      burger.classList.remove('active');
      nav.classList.remove('active');
      body.classList.remove('menu-open');
    }
  });

  // Закрыть меню по клавише Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const body = document.body;
      if (body.classList.contains('menu-open')) {
        toggleMobileMenu();
      }
    }
  });
}

/* ==========================================
   ПЛАВНАЯ ПРОКРУТКА
   ========================================== */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href === '#') return;

      e.preventDefault();
      
      const target = document.querySelector(href);
      if (target) {
        const headerHeight = document.getElementById('header').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

function scrollToSection(selector) {
  const target = document.querySelector(selector);
  if (target) {
    const headerHeight = document.getElementById('header').offsetHeight;
    const targetPosition = target.offsetTop - headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
}

/* ==========================================
   КНОПКА "ВВЕРХ"
   ========================================== */

function initScrollToTop() {
  const scrollBtn = document.getElementById('scrollToTop');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

/* ==========================================
   ФИЛЬТРЫ ПРОЕКТОВ
   ========================================== */

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Удалить active у всех кнопок
      filterBtns.forEach(b => b.classList.remove('active'));
      // Добавить active к текущей
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ==========================================
   ТАЙМЕР ОБРАТНОГО ОТСЧЁТА
   ========================================== */

function initCountdownTimer() {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  const endDate = new Date('2026-12-31T23:59:59').getTime();
  const now = new Date().getTime();
  const distance = endDate - now;

  if (distance < 0) {
    // Акция закончилась
    document.querySelectorAll('.countdown-value').forEach(el => {
      el.textContent = '00';
    });
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Обновить основной таймер
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  if (daysEl) daysEl.textContent = days;
  if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
  if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
  if (secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');

  // Обновить финальный таймер
  const finalDays = document.getElementById('final-days');
  const finalHours = document.getElementById('final-hours');
  const finalMinutes = document.getElementById('final-minutes');

  if (finalDays) finalDays.textContent = days;
  if (finalHours) finalHours.textContent = hours;
  if (finalMinutes) finalMinutes.textContent = minutes;
}

/* ==========================================
   ЛИПКИЕ КАРТОЧКИ (эффект наложения)
   ========================================== */

function initStickyStack() {
  const cards = document.querySelectorAll('.stack-card');
  if (cards.length === 0) return;

  const topOffset = window.innerWidth <= 768 ? 76 : 96;

  function updateStack() {
    let activeIndex = -1;

    cards.forEach((card, i) => {
      if (card.getBoundingClientRect().top <= topOffset + 10) {
        activeIndex = i;
      }
    });

    cards.forEach((card, i) => {
      if (activeIndex < 0) {
        card.style.transform = '';
        card.style.opacity = '1';
        return;
      }

      const distance = activeIndex - i;
      if (distance > 0) {
        // Предыдущие карточки слегка сжимаются и приглушаются
        card.style.transform = 'scale(' + (1 - Math.min(distance, 3) * 0.025) + ')';
        card.style.opacity = String(1 - Math.min(distance, 3) * 0.12);
      } else {
        card.style.transform = '';
        card.style.opacity = '1';
      }
    });
  }

  const onScroll = throttle(updateStack, 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateStack();
}

/* ==========================================
   FLIP-КАРТОЧКИ (контроль качества)
   ========================================== */

function toggleQualityCard(card) {
  if (!card) return;

  const isToggled = card.classList.contains('flipped');

  // Закрываем остальные карточки
  document.querySelectorAll('.quality-step.flipped').forEach(item => {
    item.classList.remove('flipped');
  });

  if (!isToggled) {
    card.classList.add('flipped');
  }

  if (typeof ym !== 'undefined') {
    ym('XXXXXXXX', 'reachGoal', 'quality_card_flip');
  }
}

/* ==========================================
   FAQ АККОРДЕОН
   ========================================== */

function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-item__question');
    
    if (question) {
      question.addEventListener('click', () => {
        toggleFAQ(question);
      });
    }
  });
}

function toggleFAQ(element) {
  const faqItem = element.closest('.faq-item');
  const answer = faqItem.querySelector('.faq-item__answer');
  const icon = faqItem.querySelector('.faq-item__icon');

  // Закрыть все остальные FAQ (опционально)
  // document.querySelectorAll('.faq-item').forEach(item => {
  //   if (item !== faqItem) {
  //     item.classList.remove('active');
  //   }
  // });

  // Переключить текущий FAQ
  faqItem.classList.toggle('active');

  if (faqItem.classList.contains('active')) {
    answer.style.maxHeight = answer.scrollHeight + 'px';
    icon.textContent = '−';
  } else {
    answer.style.maxHeight = '0';
    icon.textContent = '+';
  }
}

/* ==========================================
   ВАЛИДАЦИЯ ФОРМ
   ========================================== */

function initFormValidation() {
  const forms = document.querySelectorAll('form');

  forms.forEach(form => {
    // Маска для телефона
    const phoneInputs = form.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
      input.addEventListener('input', formatPhone);
    });

    // Валидация email
    const emailInputs = form.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
      input.addEventListener('blur', validateEmail);
    });
  });
}

function formatPhone(e) {
  let value = e.target.value.replace(/\D/g, '');
  
  if (value.length > 0) {
    if (value[0] !== '7' && value[0] !== '8') {
      value = '7' + value;
    }
    if (value[0] === '8') {
      value = '7' + value.slice(1);
    }
  }

  let formatted = '+7';
  if (value.length > 1) {
    formatted += ' (' + value.substring(1, 4);
  }
  if (value.length >= 5) {
    formatted += ') ' + value.substring(4, 7);
  }
  if (value.length >= 8) {
    formatted += '-' + value.substring(7, 9);
  }
  if (value.length >= 10) {
    formatted += '-' + value.substring(9, 11);
  }

  e.target.value = formatted;
}

function validateEmail(e) {
  const email = e.target.value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email && !emailRegex.test(email)) {
    e.target.classList.add('error');
    showError(e.target, 'Неверный формат email');
  } else {
    e.target.classList.remove('error');
    hideError(e.target);
  }
}

function showError(input, message) {
  let errorEl = input.parentElement.querySelector('.error-message');
  
  if (!errorEl) {
    errorEl = document.createElement('div');
    errorEl.className = 'error-message';
    input.parentElement.appendChild(errorEl);
  }

  errorEl.textContent = message;
  errorEl.style.color = 'var(--color-danger)';
  errorEl.style.fontSize = '0.875rem';
  errorEl.style.marginTop = '0.25rem';
}

function hideError(input) {
  const errorEl = input.parentElement.querySelector('.error-message');
  if (errorEl) {
    errorEl.remove();
  }
}

/* ==========================================
   ОТПРАВКА ФОРМ
   ========================================== */

function submitCallback(event) {
  event.preventDefault();

  const form = event.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  // Показать индикатор загрузки
  showLoader(form);

  // Отправка данных (заглушка)
  setTimeout(() => {
    // Здесь должен быть реальный AJAX запрос
    console.log('Form submitted:', data);

    // Скрыть модальное окно
    closeModal('callback');

    // Показать сообщение об успехе
    showNotification('Спасибо! Мы перезвоним вам в течение 15 минут.', 'success');

    // Сброс формы
    form.reset();
    hideLoader(form);

    // Отправить событие в Яндекс.Метрику
    if (typeof ym !== 'undefined') {
      ym('XXXXXXXX', 'reachGoal', 'callback_submit');
    }
  }, 1000);
}

function submitCalculator(event) {
  event.preventDefault();

  const form = event.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  showLoader(form);

  setTimeout(() => {
    console.log('Calculator submitted:', data);
    
    // Редирект на страницу с результатами или показ результата
    window.location.href = 'thank-you.html?calculator=true';

    if (typeof ym !== 'undefined') {
      ym('XXXXXXXX', 'reachGoal', 'calculator_submit');
    }
  }, 1000);
}

function showLoader(container) {
  const loader = document.createElement('div');
  loader.className = 'form-loader';
  loader.innerHTML = '<div class="spinner"></div>';
  container.style.position = 'relative';
  container.style.opacity = '0.6';
  container.style.pointerEvents = 'none';
  container.appendChild(loader);
}

function hideLoader(container) {
  const loader = container.querySelector('.form-loader');
  if (loader) {
    loader.remove();
  }
  container.style.opacity = '1';
  container.style.pointerEvents = 'auto';
}

/* ==========================================
   УВЕДОМЛЕНИЯ
   ========================================== */

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.innerHTML = `
    <div class="notification__content">
      <span class="notification__icon">${getNotificationIcon(type)}</span>
      <span class="notification__message">${message}</span>
    </div>
    <button class="notification__close" onclick="this.parentElement.remove()">×</button>
  `;

  // Стили для уведомления (если нет в CSS)
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    z-index: 10001;
    max-width: 400px;
    animation: slideInRight 0.3s ease-out;
  `;

  document.body.appendChild(notification);

  // Автоматически удалить через 5 секунд
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 5000);
}

function getNotificationIcon(type) {
  const icons = {
    success: '✓',
    error: '✗',
    warning: '⚠',
    info: 'ℹ'
  };
  return icons[type] || icons.info;
}

/* ==========================================
   YANDEX METRIKA GOALS
   ========================================== */

function initYandexMetrika() {
  // Отслеживание кликов по телефону
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
      if (typeof ym !== 'undefined') {
        ym('XXXXXXXX', 'reachGoal', 'phone_click');
      }
    });
  });

  // Отслеживание кликов по WhatsApp/Telegram
  document.querySelectorAll('a[href*="wa.me"], a[href*="t.me"]').forEach(link => {
    link.addEventListener('click', () => {
      if (typeof ym !== 'undefined') {
        ym('XXXXXXXX', 'reachGoal', 'messenger_click');
      }
    });
  });

  // Отслеживание времени на странице
  let timeOnPage = 0;
  setInterval(() => {
    timeOnPage += 10;
    
    if (timeOnPage === 30 && typeof ym !== 'undefined') {
      ym('XXXXXXXX', 'reachGoal', 'time_30sec');
    }
    
    if (timeOnPage === 60 && typeof ym !== 'undefined') {
      ym('XXXXXXXX', 'reachGoal', 'time_1min');
    }

    if (timeOnPage === 180 && typeof ym !== 'undefined') {
      ym('XXXXXXXX', 'reachGoal', 'time_3min');
    }
  }, 10000);

  // Отслеживание скролла до 50% и 100% страницы
  let scrollTracked = {
    '50': false,
    '100': false
  };

  window.addEventListener('scroll', () => {
    const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;

    if (scrollPercent >= 50 && !scrollTracked['50']) {
      scrollTracked['50'] = true;
      if (typeof ym !== 'undefined') {
        ym('XXXXXXXX', 'reachGoal', 'scroll_50');
      }
    }

    if (scrollPercent >= 90 && !scrollTracked['100']) {
      scrollTracked['100'] = true;
      if (typeof ym !== 'undefined') {
        ym('XXXXXXXX', 'reachGoal', 'scroll_100');
      }
    }
  });
}

/* ==========================================
   УТИЛИТЫ
   ========================================== */

// Debounce функция
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle функция
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Получить параметры из URL
function getUrlParams() {
  const params = {};
  const queryString = window.location.search.substring(1);
  const pairs = queryString.split('&');
  
  pairs.forEach(pair => {
    const [key, value] = pair.split('=');
    if (key) {
      params[decodeURIComponent(key)] = decodeURIComponent(value || '');
    }
  });
  
  return params;
}

// Форматирование цены
function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
}

// Копирование текста в буфер обмена
function copyToClipboard(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showNotification('Скопировано в буфер обмена', 'success');
    });
  } else {
    // Fallback для старых браузеров
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showNotification('Скопировано в буфер обмена', 'success');
  }
}

/* ==========================================
   ЭКСПОРТ ФУНКЦИЙ
   ========================================== */

// Делаем функции доступными глобально
window.toggleMobileMenu = toggleMobileMenu;
window.scrollToSection = scrollToSection;
window.scrollToTop = scrollToTop;
window.toggleFAQ = toggleFAQ;
window.toggleQualityCard = toggleQualityCard;
window.submitCallback = submitCallback;
window.submitCalculator = submitCalculator;
window.showNotification = showNotification;
window.formatPrice = formatPrice;
window.copyToClipboard = copyToClipboard;
