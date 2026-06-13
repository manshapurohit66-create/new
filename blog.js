/* js/views/blog.js */

import { APP_DATA } from '../data.js';

export function renderBlog(container) {
  function renderArticlesList(articles) {
    let blogHTML = '';
    if (articles.length === 0) {
      return `
        <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-muted);">
          No matching articles found. Try another search.
        </div>
      `;
    }

    articles.forEach(post => {
      // Split content into paragraphs for clean rendering
      const paragraphs = post.content.split('\n\n');
      let bodyParagraphsHTML = '';
      paragraphs.forEach(p => {
        bodyParagraphsHTML += `<p style="margin-bottom: 1rem; font-size: 0.95rem; line-height: 1.6; color: var(--text-muted);">${p}</p>`;
      });

      blogHTML += `
        <div class="blog-card glass-card" id="blog-card-${post.id}" style="margin-bottom: 2.5rem; background-color: var(--bg-card);">
          <div class="blog-card-body">
            <div class="blog-card-meta" style="display: flex; gap: 1rem; font-size: 0.8rem; color: var(--text-dim); margin-bottom: 1rem;">
              <span class="blog-card-category" style="color: var(--primary); font-weight: 700; text-transform: uppercase;">${post.category}</span>
              <span>&bull;</span>
              <span>${post.date}</span>
            </div>
            
            <h3><a href="javascript:void(0);" class="blog-title-link" data-id="${post.id}" style="text-decoration: none; color: var(--text-main); font-family: var(--font-title); font-size: 1.5rem; transition: var(--transition-quick);">${post.title}</a></h3>
            
            <p class="blog-card-summary" style="color: var(--text-muted); font-size: 0.95rem; margin-top: 0.5rem; margin-bottom: 1.5rem;">${post.summary}</p>
            
            <!-- Dynamic Collapsible Content Box -->
            <div class="blog-expanded-content" style="display: none; margin-top: 1.5rem; border-top: 1px solid var(--border-glass); padding-top: 1.5rem;">
              ${bodyParagraphsHTML}
            </div>

            <div class="blog-card-footer" style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-glass); padding-top: 1.2rem; margin-top: 1rem; font-size: 0.85rem; color: var(--text-muted);">
              <span class="blog-card-author" style="font-weight: 600; color: var(--text-main);">By ${post.author}</span>
              <span style="display: flex; align-items: center; gap: 1rem;">
                <span style="color: var(--text-dim); font-size: 0.8rem;">${post.readTime}</span>
                <button class="btn btn-outline-primary read-more-btn" data-id="${post.id}" style="font-size: 0.75rem; padding: 0.4rem 0.9rem;">Read Full Article</button>
              </span>
            </div>
          </div>
        </div>
      `;
    });
    return blogHTML;
  }

  container.innerHTML = `
    <section class="home-section" style="max-width: 900px; margin: 0 auto;">
      <div class="section-header">
        <span class="tagline">News & Articles</span>
        <h2>Blog & News Hub</h2>
        <p>Stay up to date with event schedules, sports training strategies, fitness tips, and local grassroots impact stories.</p>
      </div>

      <!-- Search Bar -->
      <div class="blog-search-container" style="max-width: 500px; margin: 0 auto 4rem auto;">
        <div class="search-box">
          <input type="text" id="blog-search-input" class="form-control" placeholder="Search by title, keyword, or author...">
        </div>
      </div>

      <!-- Blog Posts Grid -->
      <div class="blog-grid" id="blog-posts-grid">
        ${renderArticlesList(APP_DATA.blog)}
      </div>
    </section>
  `;

  const searchInput = container.querySelector('#blog-search-input');
  const postsGrid = container.querySelector('#blog-posts-grid');

  // Register interactive toggle handlers
  function bindToggleHandlers() {
    const readBtns = postsGrid.querySelectorAll('.read-more-btn');
    const titleLinks = postsGrid.querySelectorAll('.blog-title-link');

    const toggleFn = (id) => {
      const card = postsGrid.querySelector(`#blog-card-${id}`);
      const btn = card.querySelector('.read-more-btn');
      const expandedBox = card.querySelector('.blog-expanded-content');

      if (expandedBox.style.display === 'none') {
        expandedBox.style.display = 'block';
        btn.textContent = 'Collapse';
        btn.style.background = 'var(--text-main)';
        btn.style.color = 'var(--bg-primary)';
      } else {
        expandedBox.style.display = 'none';
        btn.textContent = 'Read Full Article';
        btn.style.background = 'transparent';
        btn.style.color = 'var(--text-main)';
      }
    };

    readBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        toggleFn(id);
      });
    });

    titleLinks.forEach(link => {
      link.addEventListener('click', () => {
        const id = link.getAttribute('data-id');
        toggleFn(id);
      });
    });
  }

  // Initial bindings
  bindToggleHandlers();

  // Search filter functionality
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    
    const filtered = APP_DATA.blog.filter(post => {
      return post.title.toLowerCase().includes(query) ||
             post.summary.toLowerCase().includes(query) ||
             post.author.toLowerCase().includes(query) ||
             post.category.toLowerCase().includes(query);
    });

    postsGrid.innerHTML = renderArticlesList(filtered);
    bindToggleHandlers();
  });
}
