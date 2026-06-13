/* js/views/partners.js */

import { APP_DATA } from '../data.js';

export function renderPartners(container) {
  let partnersGridHTML = '';
  APP_DATA.partners.list.forEach(p => {
    partnersGridHTML += `
      <div class="partner-logo-card">
        <div>
          <div style="font-size: 0.75rem; color: var(--primary); margin-bottom: 0.25rem; text-transform: uppercase; letter-spacing: 1px;">${p.type}</div>
          <div>${p.name}</div>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <!-- Header -->
    <section class="home-section" style="padding-bottom: 2rem;">
      <div class="section-header">
        <span class="tagline">Sponsors & Partners</span>
        <h2>Partners & Sponsors</h2>
        <p>Amoraj Sport thrives on collaborative efforts. Partner with us to promote community fitness, discover raw grassroots talent, and display corporate values.</p>
      </div>
    </section>

    <!-- Introductory Grid & Current Partners -->
    <section class="home-section-alternate" style="padding-top: 5rem; padding-bottom: 5rem;">
      <div class="partners-intro">
        <div class="partners-intro-content">
          <h3>Why Partner With Us?</h3>
          <p>Sponsoring Amoraj Sport is not just about brand placements. It is an investment in social development, healthy lifestyles, and local communities. We offer our partners direct engagement opportunities with participants, schools, and families.</p>
          <p>We work closely with our partners to ensure corporate social responsibility (CSR) initiatives align with measurable social outcomes—like funding coaching courses, supplying sports kits to underprivileged youth teams, or hosting active health challenges.</p>
        </div>
        <div>
          <h4 style="font-family: var(--font-title); font-size: 1.1rem; text-transform: uppercase; margin-bottom: 1.5rem; text-align: center; color: var(--text-muted);">Our Valued Partners</h4>
          <div class="partners-grid" style="grid-template-columns: repeat(2, 1fr); margin-bottom: 0;">
            ${partnersGridHTML}
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Sponsorship Tier Calculator -->
    <section class="home-section">
      <div class="section-header">
        <span class="tagline">Interactive Tool</span>
        <h2>Sponsorship Tier Calculator</h2>
        <p>Adjust the budget slider to discover what benefits and promotional opportunities align with your organization's sponsorship commitment.</p>
      </div>

      <div class="calculator-section glass-card" style="margin-top: 3rem; padding: 0; overflow: hidden;">
        <!-- Controls -->
        <div class="calc-sliders">
          <h3>Determine Your Package</h3>
          
          <div class="calc-slider-group">
            <div class="slider-header">
              <span>Financial Contribution</span>
              <span class="slider-val" id="budget-value">$5,000</span>
            </div>
            <input type="range" class="slider-control" id="budget-slider" min="1000" max="15000" step="500" value="5000">
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-dim); margin-top: 0.5rem;">
              <span>$1,000 (Min)</span>
              <span>$15,000 (Max)</span>
            </div>
          </div>

          <div style="background: rgba(255, 255, 255, 0.02); padding: 1.5rem; border-radius: var(--border-radius-sm); border: 1px dashed var(--border-glass);">
            <h4 style="font-family: var(--font-title); font-size: 0.9rem; text-transform: uppercase; margin-bottom: 0.5rem;">Core CSR Impact Statement:</h4>
            <p id="csr-impact-statement" style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">
              At this contribution level, you fund sports training, coaching clinics, and safety gears for approximately 50 youth athletes in local districts.
            </p>
          </div>
        </div>

        <!-- Dynamic Results Display -->
        <div class="calc-results" style="padding: 3rem; display: flex; flex-direction: column; justify-content: center;">
          <div class="tier-badge" id="tier-badge-label">Gold Partner</div>
          <h3 class="tier-name" id="tier-display-name">Gold Partner</h3>
          <div class="tier-cost">Starting at <span id="tier-min-cost">$5,000</span></div>
          
          <h4 class="tier-benefits-title">Sponsor Benefits Included:</h4>
          <ul class="tier-benefits-list" id="tier-benefits-items">
            <!-- Dynamic benefits will go here -->
          </ul>
          
          <button class="btn btn-primary" id="inquire-tier-btn">Inquire About This Package</button>
        </div>
      </div>
    </section>
  `;

  // Attach Calculator Logic
  const slider = container.querySelector('#budget-slider');
  const budgetVal = container.querySelector('#budget-value');
  
  const tierBadge = container.querySelector('#tier-badge-label');
  const tierName = container.querySelector('#tier-display-name');
  const tierMinCost = container.querySelector('#tier-min-cost');
  const tierBenefitsItems = container.querySelector('#tier-benefits-items');
  const csrImpact = container.querySelector('#csr-impact-statement');
  const inquireBtn = container.querySelector('#inquire-tier-btn');

  function updateCalculator() {
    const val = parseInt(slider.value, 10);
    budgetVal.textContent = `$${val.toLocaleString()}`;

    // Find appropriate tier
    let selectedTier = APP_DATA.partners.tiers[3]; // Fallback to lowest
    for (const tier of APP_DATA.partners.tiers) {
      if (val >= tier.minCost) {
        selectedTier = tier;
        break; // Tiers are ordered descending in data.js
      }
    }

    // Update UI elements
    tierBadge.textContent = selectedTier.name;
    tierName.textContent = selectedTier.name;
    tierMinCost.textContent = `$${selectedTier.minCost.toLocaleString()}`;
    
    // Update benefits list
    let benefitsHTML = '';
    selectedTier.benefits.forEach(b => {
      benefitsHTML += `<li>${b}</li>`;
    });
    tierBenefitsItems.innerHTML = benefitsHTML;

    // Update CSR description dynamically
    let impactText = '';
    if (val >= 10000) {
      impactText = `At this Title tier, you directly sponsor a complete 3-day multi-school sports tournament, covering logistics, official referees, medical squads, and awards for over 400 competing kids.`;
    } else if (val >= 5000) {
      impactText = `Your Gold contribution funds advanced coaching certifications for 5 community volunteers, plus training apparel and safety gear for 100 youth club players.`;
    } else if (val >= 2500) {
      impactText = `At the Silver tier, you underwrite the running numbers, timers, and energy hydration points for up to 500 runners at our community marathon event.`;
    } else {
      impactText = `Your Supporter contribution provides high-quality sports kits (balls, cones, bibs) to 3 local primary school athletic squads.`;
    }
    csrImpact.textContent = impactText;
  }

  // Event listener for slider input
  slider.addEventListener('input', updateCalculator);
  
  // Initial run
  updateCalculator();

  // Inquire button pre-fill redirection
  inquireBtn.addEventListener('click', () => {
    const activeTier = tierName.textContent;
    const contributionAmount = budgetVal.textContent;
    
    // Store inquiry details in sessionStorage
    sessionStorage.setItem('amoraj_partner_inquiry_tier', activeTier);
    sessionStorage.setItem('amoraj_partner_inquiry_amount', contributionAmount);
    
    // Navigate to contact view
    window.location.hash = '#/contact';
  });
}
