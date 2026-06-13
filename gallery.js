/* js/views/gallery.js */

import { APP_DATA } from '../data.js';
import { openLightbox } from '../app.js';

let currentGalleryFilter = 'all';

export function renderGallery(container) {
  // Filter gallery items
  const filteredGallery = APP_DATA.gallery.filter(item => {
    if (currentGalleryFilter === 'all') return true;
    return item.category === currentGalleryFilter;
  });

  let galleryItemsHTML = '';
  if (filteredGallery.length === 0) {
    galleryItemsHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-muted);">
        No media items found in this category.
      </div>
    `;
  } else {
    filteredGallery.forEach((item, index) => {
      galleryItemsHTML += `
        <div class="gallery-item" data-index="${index}">
          <img src="${item.image}" alt="${item.title}">
          <div class="gallery-overlay">
            <h4>${item.title}</h4>
            <span>${item.category}</span>
          </div>
        </div>
      `;
    });
  }

  container.innerHTML = `
    <section class="home-section">
      <div class="section-header">
        <span class="tagline">Visual Highlights</span>
        <h2>Media Gallery</h2>
        <p>Browse through moments of triumphs, team huddles, fitness events, and community action captured across our programs.</p>
      </div>

      <!-- Category Filter Bar -->
      <div class="events-filter-bar">
        <button class="filter-btn ${currentGalleryFilter === 'all' ? 'active' : ''}" data-filter="all">All Photos</button>
        <button class="filter-btn ${currentGalleryFilter === 'tournaments' ? 'active' : ''}" data-filter="tournaments">Tournaments</button>
        <button class="filter-btn ${currentGalleryFilter === 'marathons' ? 'active' : ''}" data-filter="marathons">Marathons</button>
        <button class="filter-btn ${currentGalleryFilter === 'community' ? 'active' : ''}" data-filter="community">Community Highlights</button>
      </div>

      <!-- Gallery Grid -->
      <div class="gallery-grid" style="margin-top: 3rem;">
        ${galleryItemsHTML}
      </div>
    </section>
  `;

  // Attach event listeners for filtering
  const filterBtns = container.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentGalleryFilter = btn.getAttribute('data-filter');
      renderGallery(container);
    });
  });

  // Attach event listeners for opening lightbox
  const galleryItems = container.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const idx = parseInt(item.getAttribute('data-index'), 10);
      openLightbox(filteredGallery, idx);
    });
  });
}
