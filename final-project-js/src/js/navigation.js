// ============================================================================
// NAVIGATION.JS - Page Navigation with Data Attributes and Breadcrumbs
// ============================================================================

/**
 * Navigation Module - Handles page switching and breadcrumb updates
 * Uses data-page attributes on navigation links
 */
const NavigationModule = (() => {
  let currentPage = 'home';
  const pageHistory = ['home'];

  /**
   * Initialize navigation module
   */
  function init() {
    setupPageNavigation();
    setupMobileMenu();
    updateBreadcrumbs();
    console.log('Navigation module initialized');
  }

  /**
   * Setup page navigation with data-page attributes
   */
  function setupPageNavigation() {
    const navLinks = document.querySelectorAll('[data-page]');

    navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        if (page) {
          switchToPage(page);
        }
      });
    });

    // Setup anchor links for smooth scrolling
    setupAnchorLinks();
  }

  /**
   * Switch to a specific page
   * @param {string} pageName - Name of the page to switch to
   */
  function switchToPage(pageName) {
    if (pageName === currentPage) return;

    // Hide current page
    hideCurrentPage();

    // Update history
    currentPage = pageName;
    pageHistory.push(pageName);
    if (pageHistory.length > 10) {
      pageHistory.shift(); // Keep history size manageable
    }

    // Show new page
    showPage(pageName);

    // Update breadcrumbs
    updateBreadcrumbs();

    // Close mobile menu if open
    closeMobileMenu();

    console.log(`Switched to page: ${pageName}`);
  }

  /**
   * Hide the current page with transition
   */
  function hideCurrentPage() {
    const currentPageSection = document.querySelector(
      `[data-page-section="${currentPage}"]`
    );

    if (currentPageSection) {
      currentPageSection.style.opacity = '0';
      currentPageSection.style.pointerEvents = 'none';

      setTimeout(() => {
        currentPageSection.style.display = 'none';
      }, 300);
    }
  }

  /**
   * Show a specific page with transition
   * @param {string} pageName - Page name to show
   */
  function showPage(pageName) {
    const pageSection = document.querySelector(
      `[data-page-section="${pageName}"]`
    );

    if (pageSection) {
      pageSection.style.display = 'block';
      // Trigger reflow
      pageSection.offsetHeight;
      pageSection.style.opacity = '1';
      pageSection.style.pointerEvents = 'auto';
      pageSection.style.transition = 'opacity 0.3s ease-in-out';
    } else {
      console.warn(`Page section not found: ${pageName}`);
    }
  }

  /**
   * Update breadcrumb navigation
   */
  function updateBreadcrumbs() {
    const breadcrumbsContainer = document.querySelector('.breadcrumbs');

    if (!breadcrumbsContainer) return;

    const breadcrumbHTML = generateBreadcrumbs(currentPage);
    breadcrumbsContainer.innerHTML = breadcrumbHTML;

    // Attach click handlers to breadcrumb links
    const breadcrumbLinks = breadcrumbsContainer.querySelectorAll('[data-breadcrumb]');
    breadcrumbLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.breadcrumb;
        if (page) {
          switchToPage(page);
        }
      });
    });
  }

  /**
   * Generate breadcrumb HTML
   * @param {string} currentPage - Current page name
   * @returns {string} Breadcrumb HTML
   */
  function generateBreadcrumbs(currentPage) {
    const pageNames = {
      home: 'Home',
      products: 'Products',
      gallery: 'Gallery',
      services: 'Services',
      blog: 'Blog',
      testimonials: 'Testimonials',
      faq: 'FAQ',
      contacts: 'Contacts',
      about: 'About'
    };

    const breadcrumbs = [
      '<nav class="breadcrumbs__nav" aria-label="Breadcrumb">',
      '<ul class="breadcrumbs__list">',
      '<li><a href="#" data-breadcrumb="home" class="breadcrumbs__link">Home</a></li>'
    ];

    if (currentPage !== 'home') {
      breadcrumbs.push(
        '<li><span class="breadcrumbs__separator">/</span></li>',
        `<li><span class="breadcrumbs__current">${pageNames[currentPage] || currentPage}</span></li>`
      );
    }

    breadcrumbs.push('</ul>', '</nav>');

    return breadcrumbs.join('');
  }

  /**
   * Setup mobile menu toggle
   */
  function setupMobileMenu() {
    const menuToggle = document.querySelector('[data-menu-toggle]');
    const mobileMenu = document.querySelector('[data-mobile-menu]');

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        menuToggle.setAttribute(
          'aria-expanded',
          menuToggle.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'
        );
      });

      // Close menu on link click
      const menuLinks = mobileMenu.querySelectorAll('[data-page]');
      menuLinks.forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
      });
    }
  }

  /**
   * Close mobile menu
   */
  function closeMobileMenu() {
    const mobileMenu = document.querySelector('[data-mobile-menu]');
    const menuToggle = document.querySelector('[data-menu-toggle]');

    if (mobileMenu) {
      mobileMenu.classList.remove('active');
    }
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  }

  /**
   * Setup smooth anchor links
   */
  function setupAnchorLinks() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');

        if (href === '#') {
          e.preventDefault();
          return;
        }

        const target = document.querySelector(href);

        if (target) {
          e.preventDefault();

          // Scroll to target with smooth behavior
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /**
   * Get current page
   * @returns {string} Current page name
   */
  function getCurrentPage() {
    return currentPage;
  }

  /**
   * Get page history
   * @returns {Array} Array of visited pages
   */
  function getPageHistory() {
    return [...pageHistory];
  }

  /**
   * Go back to previous page
   */
  function goBack() {
    if (pageHistory.length > 1) {
      pageHistory.pop();
      const previousPage = pageHistory[pageHistory.length - 1];
      switchToPage(previousPage);
    }
  }

  /**
   * Public API
   */
  return {
    init,
    switchToPage,
    updateBreadcrumbs,
    getCurrentPage,
    getPageHistory,
    goBack,
    closeMobileMenu,
    setupAnchorLinks
  };
})();

/**
 * Initialize navigation module (legacy function for backward compatibility)
 */
function initializeNavigation() {
  NavigationModule.init();
}

/**
 * Setup mobile menu (legacy function)
 */
function setupMobileMenu() {
  NavigationModule.setupMobileMenu();
}

/**
 * Setup anchor links (legacy function)
 */
function setupAnchorLinks() {
  NavigationModule.setupAnchorLinks();
}

/**
 * Handle window resize for responsive navigation
 */
window.addEventListener(
  'resize',
  debounce(() => {
    // Reinitialize navigation on resize if needed
    NavigationModule.setupMobileMenu();
  }, 250)
);

// Export to window for use in other modules
window.NavigationModule = NavigationModule;

