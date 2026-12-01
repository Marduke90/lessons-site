/* ==========================================
   QUIZ.JS - Интерактивный квиз-калькулятор
   ========================================== */

// Состояние квиза
const quizState = {
  currentStep: 0,
  answers: {
    material: null,
    area: null,
    floors: null,
    foundation: null,
    roof: null,
    finish: null,
    extras: []
  },
  discount: 0,
  basePrice: 0,
  finalPrice: 0
};

// Начать квиз
function startQuiz() {
  document.getElementById('quiz-start').classList.remove('active');
  document.getElementById('quiz-progress').style.display = 'block';
  document.getElementById('quiz-nav').style.display = 'flex';
  
  quizState.currentStep = 1;
  showQuizStep(1);
  updateProgress();
}

// Показать шаг квиза
function showQuizStep(step) {
  // Скрыть все шаги
  document.querySelectorAll('.quiz__step').forEach(s => s.classList.remove('active'));
  
  // Показать текущий шаг
  const currentStepEl = document.querySelector(`.quiz__step[data-step="${step}"]`);
  if (currentStepEl) {
    currentStepEl.classList.add('active');
  }
  
  // Обновить кнопки навигации
  updateNavigationButtons();
  
  // Прокрутить к началу квиза
  document.getElementById('quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Обновить прогресс
function updateProgress() {
  const step = quizState.currentStep;
  const discount = step * 3; // +3% за каждый шаг
  quizState.discount = discount;
  
  // Обновить текст
  document.getElementById('current-step').textContent = step;
  document.getElementById('current-discount').textContent = discount;
  
  // Обновить прогресс-бар
  const progress = (step / 7) * 100;
  document.getElementById('progress-bar-fill').style.width = progress + '%';
  
  // Подсветить пройденные шаги
  document.querySelectorAll('.step-label').forEach((label, index) => {
    if (index < step) {
      label.style.color = '#8b6f47';
      label.style.fontWeight = '700';
    } else {
      label.style.color = '#999';
      label.style.fontWeight = '400';
    }
  });
}

// Следующий шаг
function nextQuizStep() {
  const currentStepEl = document.querySelector(`.quiz__step[data-step="${quizState.currentStep}"]`);
  
  // Проверить, что выбран хотя бы один вариант
  const hasSelection = currentStepEl.querySelector('input[type="radio"]:checked') || 
                       currentStepEl.querySelector('input[type="checkbox"]:checked');
  
  if (!hasSelection && quizState.currentStep !== 7) {
    showNotification('Выберите хотя бы один вариант', 'warning');
    return;
  }
  
  // Сохранить ответ
  saveCurrentAnswer();
  
  // Перейти к следующему шагу
  if (quizState.currentStep < 7) {
    quizState.currentStep++;
    showQuizStep(quizState.currentStep);
    updateProgress();
  } else {
    // Перейти к результату (шаг 8)
    calculateResult();
    quizState.currentStep = 8;
    showQuizStep(8);
    document.getElementById('quiz-progress').style.display = 'none';
    document.getElementById('quiz-nav').style.display = 'none';
  }
}

// Предыдущий шаг
function prevQuizStep() {
  if (quizState.currentStep > 1) {
    quizState.currentStep--;
    showQuizStep(quizState.currentStep);
    updateProgress();
  }
}

// Сохранить текущий ответ
function saveCurrentAnswer() {
  const step = quizState.currentStep;
  const currentStepEl = document.querySelector(`.quiz__step[data-step="${step}"]`);
  
  if (step === 1) {
    const selected = currentStepEl.querySelector('input[name="material"]:checked');
    if (selected) {
      quizState.answers.material = {
        value: selected.value,
        multiplier: parseFloat(selected.dataset.priceMultiplier)
      };
    }
  } else if (step === 2) {
    const selected = currentStepEl.querySelector('input[name="area"]:checked');
    if (selected) {
      quizState.answers.area = parseInt(selected.dataset.area);
    }
  } else if (step === 3) {
    const selected = currentStepEl.querySelector('input[name="floors"]:checked');
    if (selected) {
      quizState.answers.floors = {
        value: selected.value,
        priceAdd: parseInt(selected.dataset.priceAdd)
      };
    }
  } else if (step === 4) {
    const selected = currentStepEl.querySelector('input[name="foundation"]:checked');
    if (selected) {
      quizState.answers.foundation = {
        value: selected.value,
        priceAdd: parseInt(selected.dataset.priceAdd)
      };
    }
  } else if (step === 5) {
    const selected = currentStepEl.querySelector('input[name="roof"]:checked');
    if (selected) {
      quizState.answers.roof = {
        value: selected.value,
        priceAdd: parseInt(selected.dataset.priceAdd)
      };
    }
  } else if (step === 6) {
    const selected = currentStepEl.querySelector('input[name="finish"]:checked');
    if (selected) {
      quizState.answers.finish = {
        value: selected.value,
        priceAdd: parseInt(selected.dataset.priceAdd)
      };
    }
  } else if (step === 7) {
    const selected = currentStepEl.querySelectorAll('input[name="extras"]:checked');
    quizState.answers.extras = Array.from(selected).map(input => ({
      value: input.value,
      priceAdd: parseInt(input.dataset.priceAdd)
    }));
  }
}

// Рассчитать итоговую стоимость
function calculateResult() {
  // Базовая цена за м² (для каркасного дома)
  const basePricePerSqm = 25000;
  
  // Площадь
  const area = quizState.answers.area || 100;
  
  // Материал (множитель)
  const materialMultiplier = quizState.answers.material?.multiplier || 1;
  
  // Базовая стоимость = площадь × цена за м² × множитель материала
  let totalPrice = area * basePricePerSqm * materialMultiplier;
  
  // Добавить стоимость этажей
  if (quizState.answers.floors) {
    totalPrice += quizState.answers.floors.priceAdd;
  }
  
  // Добавить фундамент
  if (quizState.answers.foundation) {
    totalPrice += quizState.answers.foundation.priceAdd;
  }
  
  // Добавить кровлю
  if (quizState.answers.roof) {
    totalPrice += quizState.answers.roof.priceAdd;
  }
  
  // Добавить отделку
  if (quizState.answers.finish) {
    totalPrice += quizState.answers.finish.priceAdd;
  }
  
  // Добавить дополнительные опции
  if (quizState.answers.extras.length > 0) {
    quizState.answers.extras.forEach(extra => {
      totalPrice += extra.priceAdd;
    });
  }
  
  // Сохранить базовую цену (до скидки)
  quizState.basePrice = totalPrice;
  
  // Применить скидку (21% максимум)
  const discountPercent = quizState.discount;
  const discountAmount = totalPrice * (discountPercent / 100);
  quizState.finalPrice = totalPrice - discountAmount;
  
  // Обновить UI
  displayResult();
}

// Отобразить результат
function displayResult() {
  const priceWithoutDiscount = quizState.basePrice;
  const priceWithDiscount = quizState.finalPrice;
  const savings = priceWithoutDiscount - priceWithDiscount;
  const discountPercent = quizState.discount;
  
  // Форматировать цены
  document.getElementById('price-without-discount').textContent = formatPrice(priceWithoutDiscount);
  document.getElementById('final-price').textContent = formatPrice(priceWithDiscount);
  document.getElementById('savings-amount').textContent = formatPrice(savings);
  document.getElementById('final-discount-percent').textContent = discountPercent;
  
  // Разбивка стоимости
  const breakdown = [];
  
  if (quizState.answers.material) {
    const materialNames = {
      frame: 'Каркасный дом',
      timber: 'Профилированный брус',
      glulam: 'Клеёный брус',
      log: 'Оцилиндрованное бревно'
    };
    breakdown.push(`✓ Материал: ${materialNames[quizState.answers.material.value]}`);
  }
  
  if (quizState.answers.area) {
    breakdown.push(`✓ Площадь: ${quizState.answers.area} м²`);
  }
  
  if (quizState.answers.floors) {
    const floorNames = {
      '1': '1 этаж',
      '1.5': '1 этаж + мансарда',
      '2': '2 этажа'
    };
    breakdown.push(`✓ Этажность: ${floorNames[quizState.answers.floors.value]}`);
  }
  
  if (quizState.answers.foundation) {
    const foundationNames = {
      pile: 'Свайно-винтовой фундамент',
      slab: 'Монолитная плита',
      strip: 'Ленточный фундамент'
    };
    breakdown.push(`✓ Фундамент: ${foundationNames[quizState.answers.foundation.value]}`);
  }
  
  if (quizState.answers.roof) {
    const roofNames = {
      metal: 'Металлочерепица',
      soft: 'Мягкая кровля',
      ceramic: 'Керамическая черепица'
    };
    breakdown.push(`✓ Кровля: ${roofNames[quizState.answers.roof.value]}`);
  }
  
  if (quizState.answers.finish) {
    const finishNames = {
      rough: 'Без отделки',
      basic: 'Чистовая отделка',
      turnkey: 'Под ключ'
    };
    breakdown.push(`✓ Отделка: ${finishNames[quizState.answers.finish.value]}`);
  }
  
  if (quizState.answers.extras.length > 0) {
    const extraNames = {
      terrace: 'Терраса 15 м²',
      garage: 'Гараж',
      sauna: 'Баня 3×4 м',
      smart: 'Умный дом'
    };
    quizState.answers.extras.forEach(extra => {
      breakdown.push(`✓ ${extraNames[extra.value]}`);
    });
  }
  
  document.getElementById('price-breakdown').innerHTML = breakdown.join('<br>');
}

// Форматировать цену
function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
}

// Обновить кнопки навигации
function updateNavigationButtons() {
  const prevBtn = document.getElementById('quiz-prev-btn');
  const nextBtn = document.getElementById('quiz-next-btn');
  
  if (quizState.currentStep === 1) {
    prevBtn.style.display = 'none';
  } else {
    prevBtn.style.display = 'inline-block';
  }
  
  if (quizState.currentStep === 7) {
    nextBtn.textContent = 'Показать результат →';
  } else {
    nextBtn.textContent = 'Далее →';
  }
}

// Отправить результат квиза
function submitQuizResult(e) {
  e.preventDefault();
  
  const form = e.target;
  const formData = new FormData(form);
  const data = {
    name: formData.get('name'),
    phone: formData.get('phone'),
    email: formData.get('email'),
    quizAnswers: quizState.answers,
    basePrice: quizState.basePrice,
    finalPrice: quizState.finalPrice,
    discount: quizState.discount
  };
  
  // Валидация
  if (!data.name || !data.phone || !data.email) {
    showNotification('Заполните все обязательные поля', 'error');
    return;
  }
  
  // Email валидация
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    showNotification('Введите корректный email', 'error');
    return;
  }
  
  // Показать загрузку
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Отправка...';
  submitBtn.disabled = true;
  
  // Имитация отправки на сервер
  setTimeout(() => {
    // Здесь должна быть реальная отправка на сервер
    // fetch('/api/quiz-result', { method: 'POST', body: JSON.stringify(data) })
    
    // Показать модальное окно с лид-магнитом
    showQuizSuccessModal(data);
    
    // Метрика
    if (typeof ym !== 'undefined') {
      ym(window.ECOSROY_CONFIG?.METRIKA_ID || 'XXXXXXXX', 'reachGoal', 'quiz_complete');
      ym(window.ECOSROY_CONFIG?.METRIKA_ID || 'XXXXXXXX', 'reachGoal', 'lead_generation');
    }
    
    // Восстановить кнопку
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }, 1500);
}

// Показать модальное окно успеха с лид-магнитом
function showQuizSuccessModal(userData) {
  // Создать модальное окно успеха
  const modal = document.createElement('div');
  modal.className = 'modal active';
  modal.id = 'modal-quiz-success';
  modal.innerHTML = `
    <div class="modal__overlay"></div>
    <div class="modal__content" style="max-width: 600px; text-align: center;">
      <button class="modal__close" onclick="closeQuizSuccessModal()">×</button>
      
      <div style="font-size: 4rem; margin-bottom: 1rem;">🎉</div>
      <h3 class="modal__title" style="font-size: 1.8rem; margin-bottom: 1rem;">Спасибо, ${userData.name}!</h3>
      
      <div style="background: #f5f3ef; padding: 1.5rem; border-radius: 12px; margin-bottom: 1.5rem;">
        <p style="margin: 0; font-size: 1.05rem; line-height: 1.6; color: #2c2c2c;">
          <strong>Мы отправили вам на email:</strong><br>
          ✓ Подробный расчёт стоимости<br>
          ✓ Бесплатный дизайн-проект<br>
          ✓ PDF-гайд «Экономия 500 000 ₽»
        </p>
      </div>
      
      <div style="background: linear-gradient(135deg, #8b6f47 0%, #a58b6f 100%); color: #fff; padding: 1.5rem; border-radius: 12px; margin-bottom: 1.5rem;">
        <div style="display: flex; align-items: center; justify-content: center; gap: 1rem; margin-bottom: 1rem;">
          <div style="font-size: 2.5rem;">📘</div>
          <div style="text-align: left;">
            <div style="font-size: 1.2rem; font-weight: 700; margin-bottom: 0.25rem;">PDF-гайд уже на пути!</div>
            <div style="font-size: 0.9rem; opacity: 0.95;">Проверьте папку «Входящие» и «Спам»</div>
          </div>
        </div>
        <div style="background: rgba(255,255,255,0.2); padding: 1rem; border-radius: 8px;">
          <div style="font-size: 0.85rem; opacity: 0.9; margin-bottom: 0.5rem;">В гайде вы найдёте:</div>
          <div style="font-size: 0.9rem; display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; text-align: left;">
            <div>✓ 7 схем экономии</div>
            <div>✓ Чек-лист приёмки</div>
            <div>✓ Скрытые расходы</div>
            <div>✓ Цены материалов</div>
          </div>
        </div>
      </div>
      
      <p style="font-size: 1.05rem; color: #2c2c2c; margin-bottom: 1.5rem;">
        <strong>Мы перезвоним вам в течение 15 минут</strong><br>
        <span style="font-size: 0.9rem; color: #666;">чтобы обсудить детали проекта и ответить на вопросы</span>
      </p>
      
      <button class="btn btn--primary btn--large" onclick="closeQuizSuccessModal()" style="font-size: 1.1rem;">
        Отлично!
      </button>
    </div>
  `;
  
  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';
  
  // Закрыть через 10 секунд автоматически
  setTimeout(() => {
    closeQuizSuccessModal();
  }, 10000);
}

// Закрыть модальное окно успеха
function closeQuizSuccessModal() {
  const modal = document.getElementById('modal-quiz-success');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => modal.remove(), 300);
  }
}

// Автоматически выбирать вариант при клике на карточку
document.addEventListener('DOMContentLoaded', function() {
  document.addEventListener('click', function(e) {
    const option = e.target.closest('.quiz__option');
    if (option && !option.classList.contains('quiz__option--checkbox')) {
      const radio = option.querySelector('input[type="radio"]');
      if (radio) {
        radio.checked = true;
      }
    }
  });
});

// Экспорт функций
window.startQuiz = startQuiz;
window.nextQuizStep = nextQuizStep;
window.prevQuizStep = prevQuizStep;
window.submitQuizResult = submitQuizResult;
window.closeQuizSuccessModal = closeQuizSuccessModal;
