/* ==========================================
   MODALS.JS - Управление модальными окнами
   ========================================== */

// Открытие модального окна
function openModal(modalId) {
  const modal = document.getElementById(`modal-${modalId}`);
  
  if (!modal) {
    console.error(`Modal with id "modal-${modalId}" not found`);
    return;
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Отправить событие в Яндекс.Метрику
  if (typeof ym !== 'undefined') {
    ym('XXXXXXXX', 'reachGoal', `modal_open_${modalId}`);
  }

  // Фокус на первое поле ввода
  setTimeout(() => {
    const firstInput = modal.querySelector('input:not([type="hidden"]):not([type="checkbox"])');
    if (firstInput) {
      firstInput.focus();
    }
  }, 100);
}

// Закрытие модального окна
function closeModal(modalId) {
  const modal = document.getElementById(`modal-${modalId}`);
  
  if (!modal) {
    console.error(`Modal with id "modal-${modalId}" not found`);
    return;
  }

  modal.classList.remove('active');
  document.body.style.overflow = '';

  // Очистить форму при закрытии
  const form = modal.querySelector('form');
  if (form) {
    form.reset();
  }
}

// Закрытие по клавише Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const activeModal = document.querySelector('.modal.active');
    if (activeModal) {
      const modalId = activeModal.id.replace('modal-', '');
      closeModal(modalId);
    }
  }
});

// Закрытие по клику вне модального окна
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal__overlay')) {
    const modal = e.target.closest('.modal');
    if (modal) {
      const modalId = modal.id.replace('modal-', '');
      closeModal(modalId);
    }
  }
});

/* ==========================================
   СПЕЦИФИЧНЫЕ МОДАЛЬНЫЕ ОКНА
   ========================================== */

// Модальное окно проекта
function openProjectModal(projectId) {
  // Здесь можно загрузить данные проекта через AJAX
  // Или использовать данные из data-атрибутов
  
  console.log(`Opening project ${projectId}`);
  
  // Пример: создание динамического модального окна
  const projectData = getProjectData(projectId);
  
  if (!projectData) {
    showNotification('Проект не найден', 'error');
    return;
  }

  // Создать или обновить модальное окно проекта
  let modal = document.getElementById('modal-project');
  
  if (!modal) {
    modal = createProjectModal();
    document.body.appendChild(modal);
  }

  // Заполнить данными
  updateProjectModal(modal, projectData);
  
  // Открыть
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Метрика
  if (typeof ym !== 'undefined') {
    ym('XXXXXXXX', 'reachGoal', 'project_view');
  }
}

function createProjectModal() {
  const modal = document.createElement('div');
  modal.id = 'modal-project';
  modal.className = 'modal modal--large';
  modal.innerHTML = `
    <div class="modal__overlay" onclick="closeModal('project')"></div>
    <div class="modal__content modal__content--project">
      <button class="modal__close" onclick="closeModal('project')">×</button>
      
      <div class="project-modal">
        <div class="project-modal__gallery">
          <img id="project-main-image" src="" alt="">
          <div class="project-modal__thumbnails" id="project-thumbnails"></div>
        </div>

        <div class="project-modal__info">
          <h2 id="project-title"></h2>
          
          <div class="project-modal__specs" id="project-specs"></div>
          
          <div class="project-modal__price">
            <span class="price-label">Стоимость:</span>
            <span class="price-value" id="project-price"></span>
          </div>

          <div class="project-modal__description" id="project-description"></div>

          <div class="project-modal__features" id="project-features"></div>

          <div class="project-modal__cta">
            <button class="btn btn--primary btn--large" onclick="openModal('callback')">
              Получить консультацию
            </button>
            <button class="btn btn--outline" onclick="downloadProject()">
              Скачать планировку (PDF)
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  return modal;
}

function updateProjectModal(modal, data) {
  modal.querySelector('#project-title').textContent = data.title;
  modal.querySelector('#project-main-image').src = data.images[0];
  modal.querySelector('#project-price').textContent = formatPrice(data.price);
  modal.querySelector('#project-description').innerHTML = data.description;

  // Характеристики
  const specsHTML = `
    <div class="spec-item">
      <span class="spec-label">Материал:</span>
      <span class="spec-value">${data.material}</span>
    </div>
    <div class="spec-item">
      <span class="spec-label">Площадь:</span>
      <span class="spec-value">${data.area} м²</span>
    </div>
    <div class="spec-item">
      <span class="spec-label">Этажность:</span>
      <span class="spec-value">${data.floors}</span>
    </div>
    <div class="spec-item">
      <span class="spec-label">Спальни:</span>
      <span class="spec-value">${data.bedrooms}</span>
    </div>
  `;
  modal.querySelector('#project-specs').innerHTML = specsHTML;

  // Особенности
  const featuresHTML = data.features.map(f => `<li>${f}</li>`).join('');
  modal.querySelector('#project-features').innerHTML = `<ul class="check-list">${featuresHTML}</ul>`;

  // Миниатюры
  const thumbnailsHTML = data.images.map((img, i) => 
    `<img src="${img}" alt="Фото ${i+1}" onclick="changeProjectImage('${img}')">`
  ).join('');
  modal.querySelector('#project-thumbnails').innerHTML = thumbnailsHTML;
}

function changeProjectImage(src) {
  document.getElementById('project-main-image').src = src;
}

function getProjectData(projectId) {
  // Заглушка с данными проектов
  // В реальном проекте данные загружаются с сервера
  const projects = {
    1: {
      title: 'Скандинавия',
      material: 'Каркас',
      area: 120,
      floors: '2 этажа',
      bedrooms: 3,
      price: 3950000,
      description: '<p>Современный каркасный дом в скандинавском стиле. Просторная планировка, большие окна, функциональное использование пространства.</p>',
      features: [
        'Энергоэффективность класса A',
        'Панорамные окна в гостиной',
        'Просторная мастер-спальня с гардеробной',
        'Два санузла',
        'Терраса 15 м²'
      ],
      images: [
        'images/Gemini_Generated_Image_8aubqt8aubqt8aub.jpg',
        'images/Gemini_Generated_Image_yfdthwyfdthwyfdt.jpg'
      ]
    },
    2: {
      title: 'Альпийский',
      material: 'Клеёный брус',
      area: 150,
      floors: '2 этажа + мансарда',
      bedrooms: 4,
      price: 7800000,
      description: '<p>Премиальный дом из клеёного бруса 200 мм. Альпийская архитектура, высокие потолки, натуральные материалы.</p>',
      features: [
        'Клеёный брус 200 мм',
        'Высота потолков 3,2 м',
        'Камин в гостиной',
        'Балкон 20 м² с видом',
        'Котельная и постирочная'
      ],
      images: [
        'images/Gemini_Generated_Image_yfdthwyfdthwyfdt.jpg',
        'images/photorealistic-wooden-house-with-timber-structure.jpg'
      ]
    },
    3: {
      title: 'Минимализм',
      material: 'Каркас',
      area: 100,
      floors: '1 этаж',
      bedrooms: 2,
      price: 3500000,
      description: '<p>Компактный одноэтажный дом для небольшой семьи. Минималистичный дизайн, удобная планировка.</p>',
      features: [
        'Идеален для узких участков',
        'Экономичное отопление',
        'Открытая кухня-гостиная',
        'Две спальни',
        'Терраса 10 м²'
      ],
      images: [
        'images/photorealistic-wooden-house-with-timber-structure.jpg',
        'images/Gemini_Generated_Image_8aubqt8aubqt8aub.jpg'
      ]
    }
  };

  return projects[projectId] || null;
}

function downloadProject() {
  // Скачивание планировки проекта
  showNotification('Планировка отправлена на вашу почту', 'success');
  
  if (typeof ym !== 'undefined') {
    ym('XXXXXXXX', 'reachGoal', 'download_project');
  }
}

/* ==========================================
   МОДАЛЬНОЕ ОКНО ЗАГРУЗКИ ФАЙЛА
   ========================================== */

function openFileUpload() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.pdf,.jpg,.jpeg,.png,.doc,.docx';
  input.onchange = handleFileUpload;
  input.click();
}

function handleFileUpload(e) {
  const file = e.target.files[0];
  
  if (!file) return;

  // Проверка размера (макс 10 МБ)
  if (file.size > 10 * 1024 * 1024) {
    showNotification('Файл слишком большой. Максимум 10 МБ', 'error');
    return;
  }

  // Показать индикатор загрузки
  showNotification('Загрузка файла...', 'info');

  // Имитация загрузки на сервер
  setTimeout(() => {
    showNotification('Файл успешно загружен. Мы свяжемся с вами в течение 30 минут.', 'success');
    
    if (typeof ym !== 'undefined') {
      ym('XXXXXXXX', 'reachGoal', 'file_upload');
    }
  }, 2000);
}

/* ==========================================
   МОДАЛЬНОЕ ОКНО ВИДЕО
   ========================================== */

function openVideoModal(videoUrl) {
  let modal = document.getElementById('modal-video');
  
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modal-video';
    modal.className = 'modal modal--video';
    modal.innerHTML = `
      <div class="modal__overlay" onclick="closeVideoModal()"></div>
      <div class="modal__content modal__content--video">
        <button class="modal__close" onclick="closeVideoModal()">×</button>
        <div class="video-container">
          <iframe id="video-iframe" src="" frameborder="0" allowfullscreen></iframe>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  // Обновить URL видео
  const iframe = modal.querySelector('#video-iframe');
  iframe.src = videoUrl;

  // Открыть модальное окно
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  if (typeof ym !== 'undefined') {
    ym('XXXXXXXX', 'reachGoal', 'video_view');
  }
}

function closeVideoModal() {
  const modal = document.getElementById('modal-video');
  if (modal) {
    // Остановить видео
    const iframe = modal.querySelector('#video-iframe');
    iframe.src = '';
    
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* ==========================================
   МОДАЛЬНОЕ ОКНО ГАЛЕРЕИ (LIGHTBOX)
   ========================================== */

function openLightbox(images, startIndex = 0) {
  let modal = document.getElementById('modal-lightbox');
  
  if (!modal) {
    modal = createLightboxModal();
    document.body.appendChild(modal);
  }

  // Заполнить изображениями
  window.lightboxImages = images;
  window.lightboxIndex = startIndex;
  
  updateLightboxImage();
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function createLightboxModal() {
  const modal = document.createElement('div');
  modal.id = 'modal-lightbox';
  modal.className = 'modal modal--lightbox';
  modal.innerHTML = `
    <div class="modal__overlay" onclick="closeLightbox()"></div>
    <div class="lightbox">
      <button class="lightbox__close" onclick="closeLightbox()">×</button>
      <button class="lightbox__prev" onclick="prevLightboxImage()">‹</button>
      <button class="lightbox__next" onclick="nextLightboxImage()">›</button>
      
      <div class="lightbox__image-container">
        <img id="lightbox-image" src="" alt="">
      </div>
      
      <div class="lightbox__counter">
        <span id="lightbox-current">1</span> / <span id="lightbox-total">1</span>
      </div>
    </div>
  `;
  return modal;
}

function updateLightboxImage() {
  const image = document.getElementById('lightbox-image');
  const current = document.getElementById('lightbox-current');
  const total = document.getElementById('lightbox-total');

  image.src = window.lightboxImages[window.lightboxIndex];
  current.textContent = window.lightboxIndex + 1;
  total.textContent = window.lightboxImages.length;
}

function nextLightboxImage() {
  window.lightboxIndex = (window.lightboxIndex + 1) % window.lightboxImages.length;
  updateLightboxImage();
}

function prevLightboxImage() {
  window.lightboxIndex = (window.lightboxIndex - 1 + window.lightboxImages.length) % window.lightboxImages.length;
  updateLightboxImage();
}

function closeLightbox() {
  const modal = document.getElementById('modal-lightbox');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Навигация стрелками клавиатуры в lightbox
document.addEventListener('keydown', (e) => {
  const lightbox = document.getElementById('modal-lightbox');
  if (lightbox && lightbox.classList.contains('active')) {
    if (e.key === 'ArrowRight') {
      nextLightboxImage();
    } else if (e.key === 'ArrowLeft') {
      prevLightboxImage();
    }
  }
});

/* ==========================================
   ОБРАБОТКА ФОРМЫ ЛИД-МАГНИТА
   ========================================== */

function submitLeadMagnet(e) {
  e.preventDefault();
  
  const form = e.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  
  // Валидация
  if (!data.name || !data.email || !data.phone) {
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
    // fetch('/api/lead-magnet', { method: 'POST', body: JSON.stringify(data) })
    
    // Показать успех
    closeModal('lead-magnet');
    showNotification('Гайд отправлен на ваш email! Проверьте почту.', 'success');
    
    // Метрика
    if (typeof ym !== 'undefined') {
      ym(window.ECOSROY_CONFIG?.METRIKA_ID || 'XXXXXXXX', 'reachGoal', 'lead_magnet_download');
    }
    
    // Восстановить кнопку
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    form.reset();
  }, 1500);
}

/* ==========================================
   ЭКСПОРТ ФУНКЦИЙ
   ========================================== */

window.openModal = openModal;
window.closeModal = closeModal;
window.openProjectModal = openProjectModal;
window.changeProjectImage = changeProjectImage;
window.downloadProject = downloadProject;
window.openFileUpload = openFileUpload;
window.openVideoModal = openVideoModal;
window.closeVideoModal = closeVideoModal;
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.nextLightboxImage = nextLightboxImage;
window.prevLightboxImage = prevLightboxImage;
window.submitLeadMagnet = submitLeadMagnet;
