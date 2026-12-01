/* ==========================================
   EVENT DELEGATION FOR DATA-ACTION ATTRIBUTES
   ========================================== */

document.addEventListener('click', function(e) {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  
  const action = target.dataset.action;
  const modalId = target.dataset.modal;
  const url = target.dataset.url;
  const projectId = target.dataset.projectId;
  const src = target.dataset.src;
  const filter = target.dataset.filter;
  
  switch (action) {
    case 'openModal':
      if (modalId) openModal(modalId);
      break;
    case 'closeModal':
      if (modalId) closeModal(modalId);
      break;
    case 'navigate':
      if (url) window.location.href = url;
      break;
    case 'toggleFAQ':
      toggleFAQ(target);
      break;
    case 'toggleQualityCard':
      toggleQualityCard(target);
      break;
    case 'openProjectModal':
      if (projectId) openProjectModal(parseInt(projectId));
      break;
    case 'changeProjectImage':
      if (src) changeProjectImage(src);
      break;
    case 'downloadProject':
      downloadProject();
      break;
    case 'openFileUpload':
      openFileUpload();
      break;
    case 'openVideoModal':
      break;
    case 'openLightbox':
      break;
    case 'closeLightbox':
      closeLightbox();
      break;
    case 'nextLightboxImage':
      nextLightboxImage();
      break;
    case 'prevLightboxImage':
      prevLightboxImage();
      break;
    case 'claimDiscount':
      claimDiscount();
      break;
    case 'closeDiscountPopup':
      closeDiscountPopup();
      break;
    case 'openVideoModal':
      break;
    case 'toggleMobileMenu':
      toggleMobileMenu();
      break;
    case 'openModal':
      if (modalId) openModal(modalId);
      break;
    case 'openProjectModal':
      if (projectId) openProjectModal(parseInt(projectId));
      break;
    case 'downloadProject':
      downloadProject();
      break;
    case 'openFileUpload':
      openFileUpload();
      break;
    case 'toggleFAQ':
      toggleFAQ(target);
      break;
    case 'toggleQualityCard':
      toggleQualityCard(target);
      break;
    case 'filterProjects':
      if (filter) filterProjects(filter);
      break;
    case 'openModal':
      if (modalId) openModal(modalId);
      break;
    case 'claimDiscount':
      claimDiscount();
      break;
    case 'closeDiscountPopup':
      closeDiscountPopup();
      break;
    case 'openVideoModal':
      break;
    case 'toggleMobileMenu':
      toggleMobileMenu();
      break;
    case 'filterProjects':
      if (filter) filterProjects(filter);
      break;
  }
});

/* ==========================================
   KEYBOARD NAVIGATION FOR MODALS
   ========================================== */

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const activeModal = document.querySelector('.modal.active');
    if (activeModal) {
      const modalId = activeModal.id.replace('modal-', '');
      closeModal(modalId);
    }
    const lightbox = document.getElementById('modal-lightbox');
    if (lightbox && lightbox.classList.contains('active')) {
      closeLightbox();
    }
    const videoModal = document.getElementById('modal-video');
    if (videoModal && videoModal.classList.contains('active')) {
      closeVideoModal();
    }
  }
  
  // Arrow keys for lightbox
  if (e.key === 'ArrowRight') {
    const lightbox = document.getElementById('modal-lightbox');
    if (lightbox && lightbox.classList.contains('active')) {
      nextLightboxImage();
    }
  } else if (e.key === 'ArrowLeft') {
    const lightbox = document.getElementById('modal-lightbox');
    if (lightbox && lightbox.classList.contains('active')) {
      prevLightboxImage();
    }
  }
});

/* ==========================================
   PROJECT FILTERS
   ========================================== */

function filterProjects(filter) {
  const cards = document.querySelectorAll('.project-card');
  const buttons = document.querySelectorAll('.filter-btn');
  
  buttons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  
  cards.forEach(card => {
    const category = card.dataset.category;
    if (filter === 'all' || category === filter) {
      card.style.display = 'block';
      requestAnimationFrame(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      });
    } else {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(() => {
        card.style.display = 'none';
      }, 300);
    }
  });
}

/* ==========================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerHeight = document.getElementById('header').offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  });
});

// Initialize project filters on DOM ready
document.addEventListener('DOMContentLoaded', function() {
  initProjectFilters();
});

// Make filterProjects globally available
window.filterProjects = filterProjects;