/* js/views/home.js */

import { APP_DATA } from '../data.js';

export function renderHome(container) {
  // Get upcoming events to display as featured
  const upcomingEvents = APP_DATA.events.filter(e => e.category === 'upcoming').slice(0, 2);
  
  let eventsHTML = '';
  upcomingEvents.forEach(ev => {
    eventsHTML += `
      <div class="event-card">
        <div class="event-img-wrapper">
          <img src="${ev.image}" alt="${ev.title}" class="event-img">
          <span class="event-category-badge">${ev.category}</span>
        </div>
        <div class="event-body">
          <span class="event-date">${ev.date}</span>
          <h3>${ev.title}</h3>
          <p class="event-desc">${ev.description}</p>
          <div class="event-meta">
            <span class="event-meta-item">📍 <strong>${ev.location.split(',')[0]}</strong></span>
            <span class="event-meta-item">🏷️ <strong>${ev.fee}</strong></span>
          </div>
          <div class="event-cta-container">
            <a href="#/events" class="btn btn-outline-primary">Learn More & Register</a>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <section class="hero">
      <div class="hero-bg-container">
        <img src="assets/images/football.png" alt="Amoraj Sport Hero" class="hero-bg-image">
        <div class="hero-overlay"></div>
      </div>
      <div class="hero-grid">
        <div class="hero-content">
          <span class="title-italic text-gradient-primary" style="font-weight: 800; font-size: 1.1rem; letter-spacing: 2px; text-transform: uppercase;">Amoraj Sport Initiative</span>
          <h1>
            <span>Where Passion Meets</span>
            <span class="text-gradient">Performance</span>
          </h1>
          <p>Building Champions. Inspiring Communities. Growing Sport. We use sports as a tool for long-term community development, fitness, and positive social impact.</p>
          <div class="hero-btns">
            <a href="#/events" class="btn btn-primary">Explore Events</a>
            <a href="#/partners" class="btn btn-secondary">Become a Sponsor</a>
          </div>
        </div>
        
        <div class="hero-card">
          <span class="athlete-badge">Theme Spotlight</span>
          <h3>Empowering Communities</h3>
          <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.5rem; line-height: 1.5;">
            "We believe that sports have the power to inspire, unite, and transform lives. Our programs create gateways for youth and athletes to learn and grow."
          </p>
          <a href="#/about" class="btn btn-outline-primary" style="font-size: 0.8rem; padding: 0.6rem 1.2rem;">Our Full Story</a>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-container">
      <div class="glass-card stats-grid">
        <div class="stat-item">
          <div class="stat-number text-gradient-primary" data-target="15000">0</div>
          <div class="stat-label">Athletes Engaged</div>
        </div>
        <div class="stat-item">
          <div class="stat-number text-gradient" data-target="50">0</div>
          <div class="stat-label">Events & Tournaments</div>
        </div>
        <div class="stat-item">
          <div class="stat-number text-gradient" data-target="12">0</div>
          <div class="stat-label">Grassroots Centers</div>
        </div>
        <div class="stat-item">
          <div class="stat-number text-gradient-primary" data-target="98">0</div>
          <div class="stat-label">% Positive Impact Rate</div>
        </div>
      </div>
    </section>

    <!-- Core Philosophy Section -->
    <section class="home-section">
      <div class="section-header">
        <span class="tagline">Our Philosophy</span>
        <h2>What Makes Us Different</h2>
        <p>Amoraj Sport is not just about organizing events. We focus on building a long-term sports culture and creating opportunities for emerging grassroots talent.</p>
      </div>
      
      <div class="about-grid" style="margin-top: 3rem;">
        <div class="about-content">
          <h3>Empowering Grassroots Talent</h3>
          <p>We provide training infrastructure, quality coaching support, and access to competitions for athletes who otherwise lack resources. By organizing campaigns and school partnerships, we cultivate fitness as a daily habit.</p>
          <p>Our focus ranges from youth developmental leagues to community health runs, building a continuous pipeline for athletic success and healthy living.</p>
          <a href="#/about" class="btn btn-primary" style="margin-top: 1rem;">Learn About Our Vision</a>
        </div>
        <div class="values-grid">
          <div class="value-card">
            <h4>🏅 Community First</h4>
            <p>Sports serve to bring people together, creating safe environments for growth and social inclusion.</p>
          </div>
          <div class="value-card">
            <h4>🔥 Inclusivity</h4>
            <p>Providing opportunities for all ages, genders, and socioeconomic groups to participate.</p>
          </div>
          <div class="value-card">
            <h4>⚡ Excellence</h4>
            <p>Striving for elite standards in training, sports science support, and tournament execution.</p>
          </div>
          <div class="value-card">
            <h4>🤝 Collaboration</h4>
            <p>Cooperating with academic institutions, government bodies, and commercial sponsors.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Events Section -->
    <section class="home-section-alternate">
      <div class="section-header">
        <span class="tagline">Live Action</span>
        <h2>Featured Tournaments & Events</h2>
        <p>Get involved! Participate in our upcoming championships or support local teams at our tournament venues.</p>
      </div>
      
      <div class="events-grid" style="margin-top: 3rem;">
        ${eventsHTML}
      </div>
      
      <div style="text-align: center; margin-top: 4rem;">
        <a href="#/events" class="btn btn-secondary">View All Scheduled Events</a>
      </div>
    </section>
  `;

  // Start stats count-up animation
  animateStats();
}

// Stats Count-up logic
function animateStats() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'), 10);
    const duration = 2000; // 2 seconds animation
    const stepTime = Math.max(Math.floor(duration / target), 15);
    let current = 0;
    
    // Add plus signs or percentages where appropriate
    const suffix = target === 15000 ? '+' : (target === 50 ? '+' : (target === 12 ? '+' : '%'));
    
    // Determine the step increment for large numbers
    const increment = target > 1000 ? Math.ceil(target / 100) : 1;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      
      // Format number with commas
      stat.textContent = current.toLocaleString() + suffix;
    }, stepTime);
  });
}
