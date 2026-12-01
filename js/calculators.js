/* ==========================================
   CALCULATORS.JS - Калькуляторы стоимости
   ========================================== */

/* ==========================================
   КАЛЬКУЛЯТОР РАЗБИВКИ ЦЕНЫ
   ========================================== */

function updatePricingBreakdown() {
  const select = document.getElementById('house-select');
  if (!select) return;

  const houseType = select.value;
  const breakdown = getPricingBreakdown(houseType);

  if (!breakdown) return;

  // Обновить значения в таблице
  document.getElementById('price-foundation').textContent = formatPrice(breakdown.foundation);
  document.getElementById('price-box').textContent = formatPrice(breakdown.box);
  document.getElementById('price-roof').textContent = formatPrice(breakdown.roof);
  document.getElementById('price-windows').textContent = formatPrice(breakdown.windows);
  document.getElementById('price-engineering').textContent = formatPrice(breakdown.engineering);
  document.getElementById('price-interior').textContent = formatPrice(breakdown.interior);
  document.getElementById('price-exterior').textContent = formatPrice(breakdown.exterior);
  document.getElementById('price-stairs').textContent = formatPrice(breakdown.stairs);
  document.getElementById('price-total').textContent = formatPrice(breakdown.total);

  // Обновить проценты
  document.getElementById('percent-foundation').textContent = Math.round((breakdown.foundation / breakdown.total) * 100) + '%';
  document.getElementById('percent-box').textContent = Math.round((breakdown.box / breakdown.total) * 100) + '%';
  document.getElementById('percent-roof').textContent = Math.round((breakdown.roof / breakdown.total) * 100) + '%';
  document.getElementById('percent-windows').textContent = Math.round((breakdown.windows / breakdown.total) * 100) + '%';
  document.getElementById('percent-engineering').textContent = Math.round((breakdown.engineering / breakdown.total) * 100) + '%';
  document.getElementById('percent-interior').textContent = Math.round((breakdown.interior / breakdown.total) * 100) + '%';
  document.getElementById('percent-exterior').textContent = Math.round((breakdown.exterior / breakdown.total) * 100) + '%';
  document.getElementById('percent-stairs').textContent = Math.round((breakdown.stairs / breakdown.total) * 100) + '%';
}

function getPricingBreakdown(houseType) {
  const breakdowns = {
    'frame-100': {
      foundation: 420000,
      box: 850000,
      roof: 480000,
      windows: 320000,
      engineering: 550000,
      interior: 580000,
      exterior: 250000,
      stairs: 100000,
      total: 3550000
    },
    'frame-120': {
      foundation: 450000,
      box: 950000,
      roof: 520000,
      windows: 380000,
      engineering: 620000,
      interior: 680000,
      exterior: 280000,
      stairs: 120000,
      total: 4000000
    },
    'timber-120': {
      foundation: 480000,
      box: 1200000,
      roof: 550000,
      windows: 420000,
      engineering: 650000,
      interior: 720000,
      exterior: 320000,
      stairs: 150000,
      total: 4490000
    },
    'glulam-150': {
      foundation: 550000,
      box: 2100000,
      roof: 680000,
      windows: 520000,
      engineering: 780000,
      interior: 850000,
      exterior: 420000,
      stairs: 180000,
      total: 6080000
    }
  };

  return breakdowns[houseType] || breakdowns['frame-120'];
}

/* ==========================================
   КАЛЬКУЛЯТОР ИПОТЕКИ
   ========================================== */

function calculateMortgage() {
  const price = parseFloat(document.getElementById('mortgage-price').value);
  const downPayment = parseFloat(document.getElementById('mortgage-down-payment').value);
  const term = parseInt(document.getElementById('mortgage-term').value);
  const rate = parseFloat(document.getElementById('mortgage-rate').value);

  if (isNaN(price) || isNaN(downPayment) || isNaN(term) || isNaN(rate)) {
    return;
  }

  const loanAmount = price - downPayment;
  const monthlyRate = rate / 100 / 12;
  const numPayments = term * 12;

  // Формула аннуитетного платежа
  const monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                        (Math.pow(1 + monthlyRate, numPayments) - 1);

  const totalPayment = monthlyPayment * numPayments;
  const overpayment = totalPayment - loanAmount;

  // Обновить результаты
  const monthlyEl = document.getElementById('mortgage-monthly');
  const overpaymentEl = document.getElementById('mortgage-overpayment');
  const loanTotalEl = document.getElementById('mortgage-loan-total');

  if (monthlyEl) monthlyEl.textContent = formatPrice(Math.round(monthlyPayment));
  if (overpaymentEl) overpaymentEl.textContent = formatPrice(Math.round(overpayment));
  if (loanTotalEl) loanTotalEl.textContent = formatPrice(loanAmount);

  // Обновить график
  updateMortgageChart(loanAmount, overpayment);

  // Метрика
  if (typeof ym !== 'undefined') {
    ym('XXXXXXXX', 'reachGoal', 'mortgage_calculate');
  }
}

function updateMortgageChart(principal, interest) {
  // Простая визуализация (можно использовать Chart.js для более красивого графика)
  const total = principal + interest;
  const principalPercent = (principal / total) * 100;
  const interestPercent = (interest / total) * 100;

  const chart = document.getElementById('mortgage-chart');
  if (!chart) return;

  chart.innerHTML = `
    <div class="chart-bar">
      <div class="chart-segment chart-segment--principal" style="width: ${principalPercent}%">
        Сумма кредита: ${formatPrice(principal)}
      </div>
      <div class="chart-segment chart-segment--interest" style="width: ${interestPercent}%">
        Переплата: ${formatPrice(interest)}
      </div>
    </div>
  `;
}

/* ==========================================
   КАЛЬКУЛЯТОР ДОМ vs КВАРТИРА
   ========================================== */

function calculateComparison() {
  const aptPrice = parseInt(document.getElementById('apt-price').value);
  const aptArea = parseInt(document.getElementById('apt-area').value);
  const housePrice = parseInt(document.getElementById('house-price').value);
  const houseArea = parseInt(document.getElementById('house-area').value);
  const downPayment = parseInt(document.getElementById('down-payment').value);
  const term = parseInt(document.getElementById('term').value);
  const mortgageType = document.querySelector('input[name="mortgage-type"]:checked').value;

  // Обновить дисплеи слайдеров
  document.getElementById('apt-price-display').textContent = aptPrice.toLocaleString('ru-RU');
  document.getElementById('apt-area-display').textContent = aptArea;
  document.getElementById('house-price-display').textContent = housePrice.toLocaleString('ru-RU');
  document.getElementById('house-area-display').textContent = houseArea;
  document.getElementById('down-payment-display').textContent = downPayment;
  document.getElementById('term-display').textContent = term;

  // Расчёт ипотеки
  const aptRate = mortgageType === 'family' ? 0.14 : 0.14; // Рыночная ставка для квартиры
  const houseRate = mortgageType === 'family' ? 0.06 : 0.14; // Семейная или рыночная для дома

  const aptLoan = aptPrice * (1 - downPayment / 100);
  const houseLoan = housePrice * (1 - downPayment / 100);

  const aptPayment = calculateMonthlyPayment(aptLoan, aptRate, term);
  const housePayment = calculateMonthlyPayment(houseLoan, houseRate, term);

  // Коммуналка (примерные расчёты)
  const aptUtilities = Math.round(aptArea * 120); // 120 руб/м² для квартиры
  const houseUtilities = Math.round(houseArea * 90); // 90 руб/м² для дома (газ дешевле центрального отопления)

  // Транспорт
  const aptTransport = 2500; // Метро
  const houseTransport = 8000; // Бензин

  // Итого
  const aptTotal = aptPayment + aptUtilities + aptTransport;
  const houseTotal = housePayment + houseUtilities + houseTransport;

  const savings = aptTotal - houseTotal;
  const savingsYear = savings * 12;
  const savingsTotal = savings * 12 * term;

  // Обновить результаты
  document.getElementById('result-apt-payment').textContent = formatPrice(aptPayment);
  document.getElementById('result-house-payment').textContent = formatPrice(housePayment);
  document.getElementById('result-apt-utilities').textContent = formatPrice(aptUtilities);
  document.getElementById('result-house-utilities').textContent = formatPrice(houseUtilities);
  document.getElementById('result-apt-transport').textContent = formatPrice(aptTransport);
  document.getElementById('result-house-transport').textContent = formatPrice(houseTransport);
  document.getElementById('result-apt-total').textContent = formatPrice(aptTotal);
  document.getElementById('result-house-total').textContent = formatPrice(houseTotal);

  document.getElementById('result-savings-month').textContent = formatPrice(Math.abs(savings)) + '/мес';
  document.getElementById('result-savings-total').textContent = formatPrice(Math.abs(savingsTotal));

  // Площадь и стоимость за м²
  const aptPricePerSqm = Math.round(aptPrice / aptArea);
  const housePricePerSqm = Math.round(housePrice / houseArea);
  
  document.getElementById('result-area-comparison').textContent = 
    `${aptArea} м² vs ${houseArea} м² (×${(houseArea/aptArea).toFixed(1)})`;
  document.getElementById('result-price-per-sqm').textContent = 
    `${aptPricePerSqm.toLocaleString('ru-RU')} ₽ vs ${housePricePerSqm.toLocaleString('ru-RU')} ₽`;

  // Метрика
  if (typeof ym !== 'undefined') {
    ym('XXXXXXXX', 'reachGoal', 'comparison_calculate');
  }
}

function calculateMonthlyPayment(principal, rate, years) {
  const monthlyRate = rate / 12;
  const numPayments = years * 12;
  
  if (rate === 0) {
    return Math.round(principal / numPayments);
  }

  const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                 (Math.pow(1 + monthlyRate, numPayments) - 1);
  
  return Math.round(payment);
}

/* ==========================================
   КАЛЬКУЛЯТОР ВЫБОРА БОНУСОВ
   ========================================== */

function initBonusCalculator() {
  const bonusCheckboxes = document.querySelectorAll('input[name="bonus"]');
  
  if (bonusCheckboxes.length === 0) return;

  bonusCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateBonusCalculation);
  });
}

function updateBonusCalculation(event) {
  const checked = document.querySelectorAll('input[name="bonus"]:checked');
  const count = checked.length;
  
  // Ограничение выбора 3 бонусов
  if (count > 3) {
    if (event && event.target) {
      event.target.checked = false;
    }
    showNotification('Можно выбрать максимум 3 бонуса', 'warning');
    return;
  }

  // Подсчёт суммы бонусов
  let bonusTotal = 0;
  checked.forEach(cb => {
    bonusTotal += parseInt(cb.dataset.price);
  });

  // Обновить счётчики
  const countElements = document.querySelectorAll('#bonus-count, #bonus-count-2');
  countElements.forEach(el => {
    if (el) el.textContent = count;
  });

  const bonusTotalEl = document.getElementById('bonus-total');
  if (bonusTotalEl) {
    bonusTotalEl.textContent = formatPrice(bonusTotal);
  }

  const totalSavingsEl = document.getElementById('total-savings');
  if (totalSavingsEl) {
    totalSavingsEl.textContent = formatPrice(100000 + bonusTotal);
  }

  // Метрика
  if (count === 3 && typeof ym !== 'undefined') {
    ym('XXXXXXXX', 'reachGoal', 'bonus_selected_3');
  }
}

/* ==========================================
   БЫСТРЫЙ КАЛЬКУЛЯТОР (мини-версия)
   ========================================== */

function quickCalculate() {
  const area = parseInt(document.getElementById('quick-area').value);
  const material = document.getElementById('quick-material').value;
  const completion = document.getElementById('quick-completion').value;

  if (isNaN(area) || !material || !completion) {
    showNotification('Заполните все поля', 'warning');
    return;
  }

  // Базовые цены за м² (примерные)
  const basePrices = {
    'frame': {
      'foundation': 15000,
      'walls': 20000,
      'turnkey': 35000
    },
    'timber': {
      'foundation': 18000,
      'walls': 25000,
      'turnkey': 42000
    },
    'glulam': {
      'foundation': 20000,
      'walls': 35000,
      'turnkey': 60000
    },
    'log': {
      'foundation': 19000,
      'walls': 30000,
      'turnkey': 50000
    }
  };

  const pricePerSqm = basePrices[material][completion];
  const basePrice = area * pricePerSqm;

  // Коэффициент этажности (если есть поле)
  let floorCoeff = 1;
  const floorsSelect = document.getElementById('quick-floors');
  if (floorsSelect) {
    const floors = parseInt(floorsSelect.value);
    if (floors === 2) floorCoeff = 1.1;
    if (floors === 3) floorCoeff = 1.15;
  }

  const totalPrice = basePrice * floorCoeff;

  // Диапазон ±15%
  const minPrice = totalPrice * 0.85;
  const maxPrice = totalPrice * 1.15;

  // Показать результат
  const resultEl = document.getElementById('quick-result');
  if (resultEl) {
    resultEl.innerHTML = `
      <div class="quick-result">
        <h3>Примерная стоимость:</h3>
        <div class="price-range">
          <span class="price-value">${formatPrice(Math.round(minPrice))}</span>
          <span class="price-separator">–</span>
          <span class="price-value">${formatPrice(Math.round(maxPrice))}</span>
        </div>
        <p class="result-note">Точная стоимость зависит от выбранных материалов и комплектации</p>
        <button class="btn btn--primary" onclick="openModal('callback')">
          Получить точный расчёт
        </button>
      </div>
    `;
    resultEl.style.display = 'block';
  }

  // Метрика
  if (typeof ym !== 'undefined') {
    ym('XXXXXXXX', 'reachGoal', 'quick_calculate');
  }
}

/* ==========================================
   ОТПРАВКА РЕЗУЛЬТАТОВ КАЛЬКУЛЯТОРА
   ========================================== */

function sendComparisonResults() {
  // Открыть модальное окно для ввода email
  const email = prompt('Введите ваш email для получения расчёта:');
  
  if (!email) return;

  if (!validateEmailString(email)) {
    showNotification('Неверный формат email', 'error');
    return;
  }

  // Показать загрузку
  showNotification('Отправка расчёта...', 'info');

  // Имитация отправки
  setTimeout(() => {
    showNotification(`Расчёт отправлен на ${email}`, 'success');
    
    if (typeof ym !== 'undefined') {
      ym('XXXXXXXX', 'reachGoal', 'calculator_email_send');
    }
  }, 1500);
}

function validateEmailString(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/* ==========================================
   ИНИЦИАЛИЗАЦИЯ КАЛЬКУЛЯТОРОВ
   ========================================== */

document.addEventListener('DOMContentLoaded', function() {
  // Калькулятор разбивки цены
  const houseSelect = document.getElementById('house-select');
  if (houseSelect) {
    houseSelect.addEventListener('change', updatePricingBreakdown);
    updatePricingBreakdown();
  }

  // Калькулятор ипотеки
  const mortgageInputs = document.querySelectorAll('#mortgage-price, #mortgage-down-payment, #mortgage-term, #mortgage-rate');
  mortgageInputs.forEach(input => {
    if (input) {
      input.addEventListener('input', debounce(calculateMortgage, 500));
    }
  });

  // Калькулятор сравнения
  const comparisonInputs = document.querySelectorAll('#apt-price, #apt-area, #house-price, #house-area, #down-payment, #term, input[name="mortgage-type"]');
  comparisonInputs.forEach(input => {
    if (input) {
      input.addEventListener('input', debounce(calculateComparison, 500));
      input.addEventListener('change', calculateComparison);
    }
  });

  // Калькулятор бонусов
  initBonusCalculator();

  // Быстрый калькулятор
  const quickCalcBtn = document.getElementById('quick-calc-btn');
  if (quickCalcBtn) {
    quickCalcBtn.addEventListener('click', quickCalculate);
  }
});

/* ==========================================
   ЭКСПОРТ ФУНКЦИЙ
   ========================================== */

window.updatePricingBreakdown = updatePricingBreakdown;
window.calculateMortgage = calculateMortgage;
window.calculateComparison = calculateComparison;
window.quickCalculate = quickCalculate;
window.sendComparisonResults = sendComparisonResults;
window.openCalculator = function() {
  openModal('calculator');
};
