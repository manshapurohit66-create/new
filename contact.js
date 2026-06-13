/* js/views/contact.js */

import { showAlert } from '../app.js';

export function renderContact(container) {
  container.innerHTML = `
    <section class="home-section">
      <div class="section-header">
        <span class="tagline">Get In Touch</span>
        <h2>Contact Us</h2>
        <p>Have questions about event registrations, athlete programs, or sponsorship options? Send us a message and our team will respond promptly.</p>
      </div>

      <div class="contact-grid" style="margin-top: 3rem; display: grid; grid-template-columns: 1fr 1.1fr; gap: 4rem; align-items: start;">
        <!-- Left Side: Contact Information -->
        <div class="contact-info">
          <h3>Let's Connect</h3>
          <p style="color: var(--text-muted); line-height: 1.6; margin-bottom: 2rem;">Whether you are a local athlete looking for support, a student seeking to volunteer, or a brand wanting to sponsor an event, we would love to hear from you.</p>
          
          <div class="contact-methods" style="display: flex; flex-direction: column; gap: 1.8rem; margin-bottom: 2.5rem;">
            <div class="contact-method-item" style="display: flex; gap: 1rem; align-items: start;">
              <div class="contact-method-icon" style="font-size: 1.5rem; color: var(--primary);">📍</div>
              <div class="contact-method-details">
                <h4 style="font-weight: 700; color: var(--text-main);">Our Headquarters</h4>
                <p style="font-size: 0.95rem; color: var(--text-muted);">128 Arena Way, Suite 400, Metro City, MC 90210</p>
              </div>
            </div>
            
            <div class="contact-method-item" style="display: flex; gap: 1rem; align-items: start;">
              <div class="contact-method-icon" style="font-size: 1.5rem; color: var(--primary);">✉️</div>
              <div class="contact-method-details">
                <h4 style="font-weight: 700; color: var(--text-main);">Email Address</h4>
                <p style="font-size: 0.95rem; color: var(--text-muted);"><a href="mailto:info@amorajsport.com" style="color: var(--primary); text-decoration: none;">info@amorajsport.com</a></p>
              </div>
            </div>

            <div class="contact-method-item" style="display: flex; gap: 1rem; align-items: start;">
              <div class="contact-method-icon" style="font-size: 1.5rem; color: var(--primary);">📞</div>
              <div class="contact-method-details">
                <h4 style="font-weight: 700; color: var(--text-main);">Phone Number</h4>
                <p style="font-size: 0.95rem; color: var(--text-muted);"><a href="tel:+15552667257" style="color: var(--text-main); text-decoration: none; font-weight: bold;">+1 (555) AMORAJ-S</a></p>
              </div>
            </div>
          </div>

          <div class="contact-social-prompt">
            <h4 style="font-size: 0.9rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 1rem; color: var(--text-main);">Follow Our Channels</h4>
            <div class="footer-socials" style="justify-content: flex-start;">
              <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">FB</a>
              <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">IG</a>
              <a href="https://twitter.com" target="_blank" rel="noopener" aria-label="Twitter">TW</a>
              <a href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube">YT</a>
            </div>
          </div>
        </div>

        <!-- Right Side: Contact Form -->
        <div class="contact-form-box glass-card" style="background-color: var(--bg-card);">
          <h3>Send a Message</h3>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 2rem;">Fill out the form below and a representative will follow up.</p>
          
          <form id="contact-us-form">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem;">
              <div class="form-group">
                <label for="contact-name">Your Name</label>
                <input type="text" id="contact-name" class="form-control" required placeholder="John Doe">
              </div>
              <div class="form-group">
                <label for="contact-email">Email Address</label>
                <input type="email" id="contact-email" class="form-control" required placeholder="john@example.com">
              </div>
            </div>

            <div class="form-group">
              <label for="contact-subject-type">Inquiry Type</label>
              <select id="contact-subject-type" class="form-control" style="background-color: var(--bg-primary); cursor: pointer;" required>
                <option value="general">General Inquiry</option>
                <option value="partnership">Partnership & Sponsorship Request</option>
                <option value="volunteer">Volunteer Sign-up</option>
                <option value="athlete">Athlete Support Program</option>
              </select>
            </div>

            <!-- Pre-fill partnership input container (displays on select change) -->
            <div class="form-group" id="partner-org-group" style="display: none;">
              <label for="contact-org">Organization / Company Name</label>
              <input type="text" id="contact-org" class="form-control" placeholder="E.g. Apex Athletics">
            </div>

            <div class="form-group">
              <label for="contact-message">Message Details</label>
              <textarea id="contact-message" class="form-control" required placeholder="Type your inquiry details here..."></textarea>
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  `;

  // Grab form inputs
  const form = container.querySelector('#contact-us-form');
  const typeDropdown = container.querySelector('#contact-subject-type');
  const orgGroup = container.querySelector('#partner-org-group');
  const messageArea = container.querySelector('#contact-message');
  const orgInput = container.querySelector('#contact-org');

  // Trigger dropdown display helper
  typeDropdown.addEventListener('change', () => {
    if (typeDropdown.value === 'partnership') {
      orgGroup.style.display = 'block';
      orgInput.setAttribute('required', 'required');
    } else {
      orgGroup.style.display = 'none';
      orgInput.removeAttribute('required');
    }
  });

  // Check for Calculator Session Data Pre-fills
  const partnerTier = sessionStorage.getItem('amoraj_partner_inquiry_tier');
  const partnerAmount = sessionStorage.getItem('amoraj_partner_inquiry_amount');

  if (partnerTier && partnerAmount) {
    // Select partnership in dropdown
    typeDropdown.value = 'partnership';
    orgGroup.style.display = 'block';
    orgInput.setAttribute('required', 'required');
    
    // Set custom message template
    messageArea.value = `Hello, our organization is interested in partnering with Amoraj Sport at the "${partnerTier}" level (${partnerAmount} package contribution). We would like to learn more about the sponsorship timeline and details. Please reach out to us at this email.`;
    
    // Clear session storage so it doesn't trigger on subsequent visits
    sessionStorage.removeItem('amoraj_partner_inquiry_tier');
    sessionStorage.removeItem('amoraj_partner_inquiry_amount');
    
    showAlert("Form Pre-filled", "We loaded your sponsorship calculator selections!");
  }

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Mock successful post
    showAlert("Message Sent!", "Thank you for reaching out. We will get back to you soon!");
    form.reset();
    
    // Re-trigger dropdown display default reset
    orgGroup.style.display = 'none';
    orgInput.removeAttribute('required');
  });
}
