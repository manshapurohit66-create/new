/* js/views/events.js */

import { APP_DATA } from '../data.js';
import { openRegistrationModal, getRegistrations, cancelRegistration } from '../app.js';

let currentFilter = 'all';

export function renderEvents(container) {
  // Read active registrations to mark already registered events
  const registeredIds = getRegistrations().map(r => r.eventId);
  
  // Filter events based on tab
  const filteredEvents = APP_DATA.events.filter(ev => {
    if (currentFilter === 'all') return true;
    return ev.category === currentFilter;
  });

  let eventsHTML = '';
  if (filteredEvents.length === 0) {
    eventsHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
        No events found in this category.
      </div>
    `;
  } else {
    filteredEvents.forEach(ev => {
      const isUpcoming = ev.category === 'upcoming';
      const isUserRegistered = registeredIds.includes(ev.id);
      
      let badgeHTML = `<span class="event-category-badge ${ev.category}">${ev.category}</span>`;
      let actionBtnHTML = '';
      let spotsHTML = '';
      
      if (isUpcoming) {
        spotsHTML = `
          <div class="event-meta-item">🎯 Spots: <strong>${ev.spotsLeft} remaining</strong></div>
        `;
        
        if (isUserRegistered) {
          actionBtnHTML = `
            <button class="btn btn-outline-primary" style="background: rgba(16, 185, 129, 0.1); border-color: var(--accent-green); color: var(--accent-green);" disabled>✓ Registered</button>
          `;
        } else {
          actionBtnHTML = `
            <button class="btn btn-primary register-trigger-btn" data-id="${ev.id}">Register Now</button>
          `;
        }
      } else {
        spotsHTML = `
          <div class="event-meta-item">🏆 Completed</div>
        `;
        actionBtnHTML = `
          <button class="btn btn-secondary past-highlights-btn" data-highlights="${ev.highlights}">View Highlights</button>
        `;
      }
      
      eventsHTML += `
        <div class="event-card" id="card-${ev.id}">
          <div class="event-img-wrapper">
            <img src="${ev.image}" alt="${ev.title}" class="event-img">
            ${badgeHTML}
          </div>
          <div class="event-body">
            <span class="event-date">${ev.date}</span>
            <h3>${ev.title}</h3>
            <p class="event-desc">${ev.description}</p>
            
            ${!isUpcoming && ev.highlights ? `
              <div style="background: rgba(255, 255, 255, 0.03); border-left: 2px solid var(--secondary); padding: 0.8rem; margin-bottom: 1.25rem; font-size: 0.85rem; border-radius: 0 4px 4px 0;">
                <strong>Highlights:</strong> ${ev.highlights}
              </div>
            ` : ''}

            <div class="event-meta">
              <div class="event-meta-item">📍 <strong>${ev.location}</strong></div>
              ${spotsHTML}
            </div>
            
            ${isUpcoming ? `
              <div class="event-meta" style="border-top: none; padding-top: 0; margin-top: 0.5rem;">
                <div class="event-meta-item">🕒 Time: <strong>${ev.time}</strong></div>
                <div class="event-meta-item">🏷️ Cost: <strong>${ev.fee}</strong></div>
              </div>
            ` : ''}

            <div class="event-cta-container">
              ${actionBtnHTML}
            </div>
          </div>
        </div>
      `;
    });
  }

  // Dashboard Registrations HTML
  const userRegs = getRegistrations();
  let dashboardHTML = '';
  
  if (userRegs.length > 0) {
    let regItemsHTML = '';
    userRegs.forEach(reg => {
      const matchEvent = APP_DATA.events.find(e => e.id === reg.eventId);
      if (matchEvent) {
        regItemsHTML += `
          <div class="reg-card">
            <div class="reg-card-header">
              <span class="reg-status">Confirmed</span>
              <button class="reg-cancel-btn" data-id="${reg.eventId}">Cancel booking</button>
            </div>
            <h4>${matchEvent.title}</h4>
            <div class="reg-details">
              <p>📅 Date: ${matchEvent.date}</p>
              <p>👤 Registered to: <strong>${reg.name}</strong></p>
              ${reg.teamName ? `<p>👥 Team: <strong>${reg.teamName}</strong></p>` : ''}
              <p>🕒 Confirmed on: ${reg.registeredAt}</p>
            </div>
          </div>
        `;
      }
    });
    
    dashboardHTML = `
      <div class="user-registrations-section">
        <h3 style="font-family: var(--font-title); font-size: 1.8rem; text-transform: uppercase; font-weight: 800; text-align: center;">My Booking Dashboard</h3>
        <p style="color: var(--text-muted); text-align: center; margin-bottom: 2rem;">Manage your active tournament passes and event reservations.</p>
        <div class="registrations-grid">
          ${regItemsHTML}
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <section class="home-section" style="padding-bottom: 2rem;">
      <div class="section-header">
        <span class="tagline">Active & Past Meets</span>
        <h2>Sporting Events & Tournaments</h2>
        <p>Register for our community-wide championships, running races, and recreational sporting events. Check stats and highlights of completed events.</p>
      </div>

      <!-- Filters Tab bar -->
      <div class="events-filter-bar">
        <button class="filter-btn ${currentFilter === 'all' ? 'active' : ''}" data-filter="all">All Events</button>
        <button class="filter-btn ${currentFilter === 'upcoming' ? 'active' : ''}" data-filter="upcoming">Upcoming</button>
        <button class="filter-btn ${currentFilter === 'past' ? 'active' : ''}" data-filter="past">Past Results</button>
      </div>

      <!-- Events Grid -->
      <div class="events-grid">
        ${eventsHTML}
      </div>

      <!-- Dashboard -->
      ${dashboardHTML}
    </section>
  `;

  // Attach event listeners for filtering
  const filterBtns = container.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.getAttribute('data-filter');
      renderEvents(container);
    });
  });

  // Attach event listeners for event registration triggers
  const registerBtns = container.querySelectorAll('.register-trigger-btn');
  registerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const eventId = btn.getAttribute('data-id');
      const eventData = APP_DATA.events.find(e => e.id === eventId);
      if (eventData) {
        openRegistrationModal(eventData);
      }
    });
  });

  // Attach event listeners for cancel triggers
  const cancelBtns = container.querySelectorAll('.reg-cancel-btn');
  cancelBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const eventId = btn.getAttribute('data-id');
      if (confirm("Are you sure you want to cancel your registration for this event?")) {
        cancelRegistration(eventId);
      }
    });
  });

  // Attach past highlights alerts
  const pastBtns = container.querySelectorAll('.past-highlights-btn');
  pastBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const highlights = btn.getAttribute('data-highlights');
      alert(`Event Highlights:\n\n${highlights}`);
    });
  });
}
