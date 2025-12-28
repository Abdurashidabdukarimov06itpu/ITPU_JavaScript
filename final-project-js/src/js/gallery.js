// ============================================================================
// GALLERY.JS - Image Gallery with 300x300px Images from JSONPlaceholder API
// ============================================================================

/**
 * Gallery Module - Manages photo gallery from JSONPlaceholder API
 * Features: Image loading, modal/lightbox view, error handling, loading states
 */
const GalleryModule = (() => {
  const API_URL = 'https://jsonplaceholder.typicode.com/photos?_limit=30';
  const IMAGE_SIZE = 300;
  let currentImageIndex = 0;
  let imageData = [];

  /**
   * Initialize gallery module
   */
  function init() {
    createGalleryMarkup();
    attachEventListeners();
    loadImages();
    console.log('Gallery module initialized');
  }

  /**
   * Create gallery HTML structure
   */
  function createGalleryMarkup() {
    // Ensure we don't overwrite existing markup. Use the existing #gallery-grid
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;

    const parent = galleryGrid.parentElement;
    if (!parent) return;

    // Insert a loading element if missing
    if (!document.getElementById('gallery-loading')) {
      const loading = document.createElement('div');
      loading.id = 'gallery-loading';
      loading.className = 'loading';
      loading.innerHTML = '<div class="loading__spinner"></div><p>Loading images...</p>';
      parent.insertBefore(loading, galleryGrid);
    }

    // Insert an error container if missing
    if (!document.getElementById('gallery-error')) {
      const err = document.createElement('div');
      err.id = 'gallery-error';
      err.className = 'error-message';
      parent.appendChild(err);
    }

    // Ensure a lightbox modal exists
    if (!document.getElementById('lightbox-modal')) {
      const modal = document.createElement('div');
      modal.id = 'lightbox-modal';
      modal.className = 'lightbox-modal';
      modal.style.display = 'none';
      modal.innerHTML = `
        <span class="lightbox-close">&times;</span>
        <button class="lightbox-prev" id="lightbox-prev">&#10094;</button>
        <div class="lightbox-content">
          <img id="lightbox-image" src="" alt="Gallery image" />
        </div>
        <button class="lightbox-next" id="lightbox-next">&#10095;</button>
        <div class="lightbox-caption" id="lightbox-caption"></div>
      `;
      parent.appendChild(modal);
    }
  }

  /**
   * Load images from JSONPlaceholder API
   */
  async function loadImages() {
    const galleryGrid = document.getElementById('gallery-grid');
    const loadingEl = document.getElementById('gallery-loading');
    const errorEl = document.getElementById('gallery-error');

    try {
      if (loadingEl) loadingEl.style.display = 'flex';
      if (errorEl) errorEl.innerHTML = '';

      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      imageData = await response.json();

      if (!Array.isArray(imageData) || imageData.length === 0) {
        throw new Error('No images found');
      }

      renderGallery(imageData);

      if (loadingEl) loadingEl.style.display = 'none';
      console.log(`Loaded ${imageData.length} images from API`);
    } catch (error) {
      console.error('Gallery loading error:', error);
      if (errorEl) {
        errorEl.innerHTML = `
          <div class="error-message">
            <p>Failed to load gallery images</p>
            <button onclick="window.GalleryModule.loadImages()">Retry</button>
          </div>
        `;
      }
      if (loadingEl) loadingEl.style.display = 'none';
    }
  }

  /**
   * Render gallery grid with images
   */
  function renderGallery(images) {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;

    galleryGrid.innerHTML = images
      .map((image, index) => `
        <div class="gallery-item" data-index="${index}">
          <img
            src="${image.thumbnailUrl}"
            alt="${image.title}"
            loading="lazy"
            class="gallery-item__image"
          />
          <div class="gallery-item__overlay">
            <span class="gallery-item__icon">🔍</span>
          </div>
        </div>
      `)
      .join('');

    attachImageListeners();
  }

  /**
   * Attach click listeners to gallery items
   */
  function attachImageListeners() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item) => {
      item.addEventListener('click', (e) => {
        const index = parseInt(item.dataset.index);
        openLightbox(index);
      });
    });
  }

  /**
   * Open lightbox modal with image
   */
  function openLightbox(index) {
    if (index < 0 || index >= imageData.length) return;

    currentImageIndex = index;
    const image = imageData[index];
    const modal = document.getElementById('lightbox-modal');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');

    if (lightboxImage && lightboxCaption && modal) {
      lightboxImage.src = image.url;
      lightboxImage.alt = image.title;
      lightboxCaption.textContent = image.title;
      modal.style.display = 'flex';
    }
  }

  /**
   * Close lightbox modal
   */
  function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) {
      modal.style.display = 'none';
    }
  }

  /**
   * Navigate to next image in lightbox
   */
  function nextImage() {
    if (currentImageIndex < imageData.length - 1) {
      openLightbox(currentImageIndex + 1);
    }
  }

  /**
   * Navigate to previous image in lightbox
   */
  function prevImage() {
    if (currentImageIndex > 0) {
      openLightbox(currentImageIndex - 1);
    }
  }

  /**
   * Attach event listeners to gallery controls
   */
  function attachEventListeners() {
    // Lightbox controls
    const closeBtn = document.querySelector('.lightbox-close');
    const nextBtn = document.getElementById('lightbox-next');
    const prevBtn = document.getElementById('lightbox-prev');
    const modal = document.getElementById('lightbox-modal');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (nextBtn) nextBtn.addEventListener('click', nextImage);
    if (prevBtn) prevBtn.addEventListener('click', prevImage);

    // Close modal on background click
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeLightbox();
        }
      });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      const modal = document.getElementById('lightbox-modal');
      if (!modal || modal.style.display === 'none') return;

      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') closeLightbox();
    });
  }

  /**
   * Public API
   */
  return {
    init,
    loadImages,
    openLightbox,
    closeLightbox,
    nextImage,
    prevImage,
  };
})();

// Legacy function for backward compatibility
function initializeGallery() {
  GalleryModule.init();
}

// Legacy function for backward compatibility
function displayGallery() {
  GalleryModule.loadImages();
}

// Legacy function for backward compatibility
function createGalleryItem(image) {
  // Create gallery item element with responsive image handling
  const item = document.createElement('div');
  item.className = 'gallery-item';
  
  // Create image that handles different sizes
  const img = document.createElement('img');
  img.src = image.thumbnailUrl || image.url;
  img.alt = image.title;
  img.className = 'gallery-item__image';
  img.style.cssText = 'width: 100%; height: 100%; object-fit: cover;';
  
  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'gallery-item__overlay';
  overlay.innerHTML = '<div class="gallery-item__icon">🔍</div>';
  
  item.appendChild(img);
  item.appendChild(overlay);
  
  // Click to view larger
  item.addEventListener('click', () => {
    GalleryModule.openLightbox(GalleryModule.imageData?.indexOf(image) || 0);
  });
  
  return item;
}

// Legacy function for backward compatibility
function openGalleryModal(image) {
  GalleryModule.openLightbox(imageData?.indexOf(image) || 0);
}

// Export to window for use in other modules
window.GalleryModule = GalleryModule;

