/* js/views/spotlight.js */

import { APP_DATA } from '../data.js';

export function renderSpotlight(container) {
  // Find featured athlete
  const featuredAthlete = APP_DATA.athletes.find(a => a.featured) || APP_DATA.athletes[0];
  
  // Get non-featured athletes
  const regularAthletes = APP_DATA.athletes.filter(a => a.id !== featuredAthlete.id);

  let achievementsHTML = '';
  featuredAthlete.achievements.forEach(ach => {
    achievementsHTML += `<li>${ach}</li>`;
  });

  let otherAthletesHTML = '';
  regularAthletes.forEach(ath => {
    let cardAchievementsHTML = '';
    ath.achievements.forEach(ach => {
      cardAchievementsHTML += `<li>${ach}</li>`;
    });

    otherAthletesHTML += `
      <div class="athlete-card" id="ath-card-${ath.id}">
        <div class="athlete-card-img-wrapper">
          <img src="${ath.image}" alt="${ath.name}">
        </div>
        <div class="athlete-card-body">
          <h4>${ath.name}</h4>
          <span class="athlete-card-sport">${ath.sport} (Age ${ath.age})</span>
          
          <p class="athlete-card-quote" style="font-style: italic; border-left: 2px solid var(--secondary); padding-left: 0.8rem; margin: 0.8rem 0; font-size: 0.85rem; color: var(--text-main);">
            "${ath.quote}"
          </p>
          
          <!-- Expandable content container -->
          <div class="athlete-expanded-content" style="display: none; margin-top: 1rem; border-top: 1px solid var(--border-glass); padding-top: 1rem;">
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem; line-height: 1.5;">${ath.story}</p>
            <h5 style="font-family: var(--font-title); font-size: 0.75rem; text-transform: uppercase; margin-bottom: 0.5rem; letter-spacing: 0.5px;">Key Achievements:</h5>
            <ul class="athlete-achievements" style="gap: 0.3rem; margin-bottom: 1rem;">
              ${cardAchievementsHTML}
            </ul>
          </div>
          
          <button class="btn btn-outline-primary toggle-story-btn" data-id="${ath.id}" style="width: 100%; font-size: 0.75rem; padding: 0.5rem 1rem; margin-top: 0.5rem;">Read Success Story</button>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <section class="home-section" style="padding-bottom: 2rem;">
      <div class="section-header">
        <span class="tagline">Rising Stars</span>
        <h2>Athlete Spotlight</h2>
        <p>Meet the emerging talents, track stars, and team leaders supported by Amoraj Sport development programs. Discover their stories, struggles, and triumphs.</p>
      </div>

      <!-- Featured Athlete Profile -->
      <div class="featured-athlete">
        <div class="athlete-img-container">
          <img src="${featuredAthlete.image}" alt="${featuredAthlete.name}">
        </div>
        <div class="athlete-content">
          <span class="athlete-badge">Athlete of the Month</span>
          <h3>${featuredAthlete.name}</h3>
          <span class="athlete-sport">${featuredAthlete.sport} &bull; Age ${featuredAthlete.age}</span>
          
          <p class="athlete-quote">"${featuredAthlete.quote}"</p>
          
          <p class="athlete-bio">${featuredAthlete.story}</p>
          
          <div style="margin-top: 1.5rem;">
            <h4 class="athlete-achievements-title">Career Milestones</h4>
            <ul class="athlete-achievements">
              ${achievementsHTML}
            </ul>
          </div>
        </div>
      </div>

      <!-- Other Athletes Section -->
      <div style="margin-top: 6rem;">
        <h3 style="font-family: var(--font-title); font-size: 1.8rem; text-transform: uppercase; font-weight: 800; text-align: center; margin-bottom: 3rem;">More Success Stories</h3>
        <div class="athletes-grid">
          ${otherAthletesHTML}
        </div>
      </div>
    </section>
  `;

  // Story toggle functionality
  const toggleButtons = container.querySelectorAll('.toggle-story-btn');
  toggleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const card = container.querySelector(`#ath-card-${id}`);
      const expandedBox = card.querySelector('.athlete-expanded-content');
      
      if (expandedBox.style.display === 'none') {
        expandedBox.style.display = 'block';
        btn.textContent = 'Hide Success Story';
        btn.style.background = 'rgba(255,255,255,0.05)';
      } else {
        expandedBox.style.display = 'none';
        btn.textContent = 'Read Success Story';
        btn.style.background = 'transparent';
      }
    });
  });
}
