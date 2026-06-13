/* js/app.js */

import { renderHome } from './views/home.js';
import { renderAbout } from './views/about.js';
import { renderEvents } from './views/events.js';
import { renderSpotlight } from './views/spotlight.js';
import { renderGallery } from './views/gallery.js';
import { renderPartners } from './views/partners.js';
import { renderBlog } from './views/blog.js';
import { renderContact } from './views/contact.js';

// Route definition mapping hash to renderer
const ROUTES = {
  '#/': renderHome,
  '#/about': renderAbout,
  '#/events': renderEvents,
  '#/spotlight': renderSpotlight,
  '#/gallery': renderGallery,
  '#/partners': renderPartners,
  '#/blog': renderBlog,
  '#/contact': renderContact,
};

// Global lightbox state
let lightboxImages = [];
let currentLightboxIndex = 0;

// Router Navigate function
function navigate() {
  const hash = window.location.hash || '#/';
  const renderFn = ROUTES[hash] || renderHome; // Fallback to Home
  const appContainer = document.getElementById('app');
  
  // Apply quick transition class
  appContainer.innerHTML = '';
  
  // Render view
  renderFn(appContainer);
  
  // Update Header Active Links
  updateActiveLinks(hash);
  
  // Scroll to Top
  window.scrollTo({ top: 0, behavior: 'instant' });
  
  // Close mobile navigation menu if open
  const navMenu = document.getElementById('nav-menu');
  const burgerMenu = document.getElementById('burger-menu');
  if (navMenu.classList.contains('active')) {
    navMenu.classList.remove('active');
    burgerMenu.classList.remove('toggle');
  }
}

// Update Active class in Navigation links
function updateActiveLinks(currentHash) {
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentHash) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Toast Alert System
export function showAlert(title, desc, isError = false) {
  const popup = document.getElementById('alert-popup');
  const icon = document.getElementById('alert-icon');
  const titleEl = document.getElementById('alert-title');
  const descEl = document.getElementById('alert-desc');
  
  if (isError) {
    popup.classList.add('error');
    icon.textContent = '✕';
  } else {
    popup.classList.remove('error');
    icon.textContent = '✔';
  }
  
  titleEl.textContent = title;
  descEl.textContent = desc;
  
  popup.classList.add('active');
  
  // Clear any existing timeouts
  if (popup.timeoutId) {
    clearTimeout(popup.timeoutId);
  }
  
  popup.timeoutId = setTimeout(() => {
    popup.classList.remove('active');
  }, 3500);
}

// Event Registration Helpers
export function openRegistrationModal(eventData) {
  const modal = document.getElementById('registration-modal');
  const eventTitleEl = document.getElementById('modal-event-title');
  const eventIdInput = document.getElementById('reg-event-id');
  const teamSizeGroup = document.getElementById('team-size-group');
  
  // Set modal text
  eventTitleEl.textContent = `Register: ${eventData.title}`;
  eventIdInput.value = eventData.id;
  
  // If corporate/football and has fee or indicates teams, show team field
  if (eventData.title.toLowerCase().includes('team') || eventData.title.toLowerCase().includes('cup') || eventData.fee.toLowerCase().includes('team')) {
    teamSizeGroup.style.display = 'block';
    teamSizeGroup.querySelector('input').setAttribute('required', 'required');
  } else {
    teamSizeGroup.style.display = 'none';
    teamSizeGroup.querySelector('input').removeAttribute('required');
  }
  
  modal.classList.add('active');
}

function closeRegistrationModal() {
  const modal = document.getElementById('registration-modal');
  modal.classList.remove('active');
  document.getElementById('event-reg-form').reset();
}

// Get User Registrations
export function getRegistrations() {
  const regs = localStorage.getItem('amoraj_registrations');
  return regs ? JSON.parse(regs) : [];
}

// Add User Registration
function saveRegistration(registration) {
  const regs = getRegistrations();
  // Check if already registered
  if (regs.some(r => r.eventId === registration.eventId)) {
    showAlert("Already Registered", "You have already registered for this sporting event.", true);
    return false;
  }
  
  regs.push(registration);
  localStorage.setItem('amoraj_registrations', JSON.stringify(regs));
  return true;
}

// Cancel User Registration
export function cancelRegistration(eventId) {
  let regs = getRegistrations();
  regs = regs.filter(r => r.eventId !== eventId);
  localStorage.setItem('amoraj_registrations', JSON.stringify(regs));
  showAlert("Registration Cancelled", "Your booking has been removed.");
  
  // Re-navigate or re-render events if currently on events page to show updates
  if (window.location.hash === '#/events') {
    navigate();
  }
}

// Gallery Lightbox Controller
export function openLightbox(imagesList, index) {
  lightboxImages = imagesList;
  currentLightboxIndex = index;
  
  const lightbox = document.getElementById('gallery-lightbox');
  lightbox.classList.add('active');
  updateLightboxContent();
}

function updateLightboxContent() {
  const imgEl = document.getElementById('lightbox-image');
  const captionEl = document.getElementById('lightbox-caption');
  
  if (lightboxImages.length > 0) {
    const item = lightboxImages[currentLightboxIndex];
    imgEl.src = item.image;
    imgEl.alt = item.title;
    captionEl.innerHTML = `<strong>${item.title}</strong> — ${item.category.toUpperCase()}`;
  }
}

function nextLightboxImage() {
  if (lightboxImages.length > 0) {
    currentLightboxIndex = (currentLightboxIndex + 1) % lightboxImages.length;
    updateLightboxContent();
  }
}

function prevLightboxImage() {
  if (lightboxImages.length > 0) {
    currentLightboxIndex = (currentLightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
    updateLightboxContent();
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('gallery-lightbox');
  lightbox.classList.remove('active');
}

// Initialize Global Interactivity Handlers
function initGlobalHandlers() {
  // Mobile Burger Menu
  const burger = document.getElementById('burger-menu');
  const nav = document.getElementById('nav-menu');
  burger.addEventListener('click', () => {
    nav.classList.toggle('active');
    burger.classList.toggle('toggle');
  });
  
  // Sticky Header Scroll
  window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Event Registration Modal Close
  document.getElementById('close-reg-modal').addEventListener('click', closeRegistrationModal);
  
  // Submit Event Form
  document.getElementById('event-reg-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const eventId = document.getElementById('reg-event-id').value;
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const phone = document.getElementById('reg-phone').value;
    const teamName = document.getElementById('reg-team-name').value;
    const notes = document.getElementById('reg-notes').value;
    
    // Save record
    const regSuccess = saveRegistration({
      eventId,
      name,
      email,
      phone,
      teamName: teamName || null,
      notes: notes || null,
      registeredAt: new Date().toLocaleDateString()
    });
    
    if (regSuccess) {
      showAlert("Registration Confirmed!", "Your pass has been secured. See you there!");
      closeRegistrationModal();
      
      // Update UI if we are on events view
      if (window.location.hash === '#/events') {
        navigate();
      }
    }
  });
  
  // Lightbox navigation
  document.getElementById('lightbox-close-btn').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-next-btn').addEventListener('click', nextLightboxImage);
  document.getElementById('lightbox-prev-btn').addEventListener('click', prevLightboxImage);
  
  // Click overlay to close lightbox
  document.getElementById('gallery-lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'gallery-lightbox') {
      closeLightbox();
    }
  });
  
  // Keyboard listeners for lightbox
  document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('gallery-lightbox');
    if (lightbox.classList.contains('active')) {
      if (e.key === 'ArrowRight') nextLightboxImage();
      if (e.key === 'ArrowLeft') prevLightboxImage();
      if (e.key === 'Escape') closeLightbox();
    }
  });

  // Theme Toggle Logic
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.body.classList.add('dark-theme');
    themeToggle.textContent = '☀️';
  } else {
    document.body.classList.remove('dark-theme');
    themeToggle.textContent = '🌙';
  }
  
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    
    // Save to localStorage
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Swap icon
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    
    showAlert("Theme Updated", `Switched to ${isDark ? 'dark' : 'light'} mode.`);
  });
}

// Run Router Initialization
window.addEventListener('hashchange', navigate);
window.addEventListener('DOMContentLoaded', () => {
  initGlobalHandlers();
  navigate();
});
