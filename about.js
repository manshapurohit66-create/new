/* js/views/about.js */

export function renderAbout(container) {
  container.innerHTML = `
    <!-- About Header -->
    <section class="home-section" style="padding-bottom: 2rem;">
      <div class="section-header">
        <span class="tagline">Who We Are</span>
        <h2>About Amoraj Sport</h2>
        <p>A dedicated sports-focused initiative promoting an active lifestyle, supporting athletes, and building a strong community sporting culture.</p>
      </div>
    </section>

    <!-- Our Vision & Mission -->
    <section class="home-section-alternate" style="padding-top: 5rem; padding-bottom: 5rem;">
      <div class="about-grid">
        <div class="glass-card" style="border-left: 4px solid var(--primary);">
          <span style="font-size: 2rem; display: block; margin-bottom: 1rem;">👁️</span>
          <h3 style="font-family: var(--font-title); font-weight: 800; text-transform: uppercase; margin-bottom: 1rem; font-size: 1.5rem;">Our Vision</h3>
          <p style="color: var(--text-muted); line-height: 1.7; font-size: 1.05rem;">
            To create a thriving, inclusive sports ecosystem where every individual—regardless of age, background, or ability—has the opportunity to participate, excel, and experience the transformative benefits of sports.
          </p>
        </div>
        
        <div class="glass-card" style="border-left: 4px solid var(--secondary);">
          <span style="font-size: 2rem; display: block; margin-bottom: 1rem;">🎯</span>
          <h3 style="font-family: var(--font-title); font-weight: 800; text-transform: uppercase; margin-bottom: 1rem; font-size: 1.5rem;">Our Mission</h3>
          <p style="color: var(--text-muted); line-height: 1.7; font-size: 1.05rem;">
            We are committed to promoting sports participation at all levels, supporting and recognizing local athletes, organizing impactful sporting events, building a community that values healthy living, and incubating emerging grassroots talent.
          </p>
        </div>
      </div>
    </section>

    <!-- Our Story -->
    <section class="home-section">
      <div class="about-grid">
        <div class="about-content">
          <span class="tagline" style="display: block; margin-bottom: 0.5rem;">Founding Story</span>
          <h3>How Amoraj Sport Began</h3>
          <p>Amoraj Sport was founded by sports enthusiasts and community organizers who recognized a critical gap: while there was immense raw athletic talent in local neighborhoods, there was a lack of structured pathways, quality coaching, and community events to bring them together.</p>
          <p>We started with a single neighborhood youth training group in 2022. Seeing the positive social impact, the discipline it built in youth, and how it unified local residents, we quickly grew our scope. Today, we stand as a key facilitator of sports development programs, large-scale marathons, and athlete recognition frameworks.</p>
          <p>We believe that sports do not just build fitness—they teach teamwork, ignite passions, shape leaders, and build highly resilient communities.</p>
        </div>
        <div style="border-radius: var(--border-radius-md); overflow: hidden; height: 350px; border: 1px solid var(--border-glass);">
          <img src="assets/images/marathon.png" alt="Runners competing" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
      </div>
    </section>

    <!-- Timeline of Progress -->
    <section class="home-section-alternate">
      <div class="section-header">
        <span class="tagline">Chronology</span>
        <h2>Milestones of Our Journey</h2>
        <p>A look back at how we expanded from a modest neighborhood running club into a multi-sport grassroots developer.</p>
      </div>

      <div class="timeline">
        <div class="timeline-item left-timeline">
          <div class="timeline-content">
            <div class="timeline-year">2022</div>
            <h4>Genesis & Core Vision</h4>
            <p>Amoraj Sport launched with just 10 athletes in a local community park, offering free weekend training sessions led by volunteer coaches.</p>
          </div>
        </div>
        
        <div class="timeline-item right-timeline">
          <div class="timeline-content">
            <div class="timeline-year">2023</div>
            <h4>First Youth League</h4>
            <p>Organized the inaugural Youth Football Cup with 12 participating local schools, discovering the critical need for grassroots sports equipment.</p>
          </div>
        </div>
        
        <div class="timeline-item left-timeline">
          <div class="timeline-content">
            <div class="timeline-year">2024</div>
            <h4>Academies & City Partnerships</h4>
            <p>Partnered with the Metro City Council to open 3 grassroots training academies, expanding programs to athletics, basketball, and volleyball.</p>
          </div>
        </div>
        
        <div class="timeline-item right-timeline">
          <div class="timeline-content">
            <div class="timeline-year">2025</div>
            <h4>Athlete Spotlight & Grants</h4>
            <p>Initiated the Athlete Recognition Program, supporting 15 emerging junior athletes with training kits, medical assistance, and competition travel grants.</p>
          </div>
        </div>

        <div class="timeline-item left-timeline">
          <div class="timeline-content">
            <div class="timeline-year">2026</div>
            <h4>State-level Community Programs</h4>
            <p>Scaled our annual community marathon to draw over 15,000 runners, partnering with national athletic brands to offer college sports scholarships.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}
