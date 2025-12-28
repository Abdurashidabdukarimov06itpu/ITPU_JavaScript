// ============================================================================
// MAP.JS - Contact Map Integration with OpenStreetMap/Leaflet
// ============================================================================

/**
 * Map Module - Manages map display on contacts page
 * Uses OpenStreetMap with Leaflet library (lightweight open-source)
 */
const MapModule = (() => {
  const DEFAULT_LAT = 40.7128;
  const DEFAULT_LNG = -74.0060;
  const DEFAULT_ZOOM = 13;
  let mapInstance = null;
  let markerInstance = null;

  const locationData = {
    name: 'Web Dev Studio',
    address: '123 Web Street, Tech City, TC 12345',
    phone: '+1 (555) 123-4567',
    email: 'contact@webdev.com',
    lat: DEFAULT_LAT,
    lng: DEFAULT_LNG
  };

  /**
   * Initialize map module
   */
  function init() {
    const mapContainer = document.getElementById('map');
    
    if (!mapContainer) {
      console.warn('Map container not found');
      return;
    }

    // Check if Leaflet library is available
    if (typeof L !== 'undefined') {
      initializeLeafletMap(mapContainer);
    } else {
      // Fallback to simple static map if Leaflet not available
      initializeStaticMap(mapContainer);
    }

    console.log('Map module initialized');
  }

  /**
   * Initialize interactive map using Leaflet library
   * @param {HTMLElement} container - Map container element
   */
  function initializeLeafletMap(container) {
    try {
      // Initialize map
      mapInstance = L.map(container).setView([locationData.lat, locationData.lng], DEFAULT_ZOOM);

      // Add tile layer (OpenStreetMap)
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors',
        maxZoom: 19
      }).addTo(mapInstance);

      // Add marker
      markerInstance = L.marker([locationData.lat, locationData.lng])
        .addTo(mapInstance)
        .bindPopup(createPopupContent())
        .openPopup();

      console.log('Leaflet map initialized successfully');
    } catch (error) {
      console.error('Error initializing Leaflet map:', error);
      initializeStaticMap(container);
    }
  }

  /**
   * Initialize static/fallback map display
   * @param {HTMLElement} container - Map container element
   */
  function initializeStaticMap(container) {
    container.innerHTML = `
      <div class="map-static" style="
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 2rem;
        box-sizing: border-box;
      ">
        <div style="text-align: center;">
          <p style="font-size: 3rem; margin-bottom: 1rem;">📍</p>
          <h3 style="margin: 0 0 1rem 0; font-size: 1.5rem;">${locationData.name}</h3>
          <p style="margin: 0.5rem 0; font-size: 1rem;">${locationData.address}</p>
          <p style="margin: 0.5rem 0;">
            <a href="tel:${locationData.phone}" style="color: white; text-decoration: none;">
              📞 ${locationData.phone}
            </a>
          </p>
          <p style="margin: 0.5rem 0;">
            <a href="mailto:${locationData.email}" style="color: white; text-decoration: none;">
              ✉️ ${locationData.email}
            </a>
          </p>
          <p style="margin-top: 1.5rem; font-size: 0.875rem; opacity: 0.8;">
            Coordinates: ${locationData.lat}°N, ${Math.abs(locationData.lng)}°W
          </p>
          <p style="font-size: 0.75rem; margin-top: 1rem; opacity: 0.6;">
            For interactive maps, include <a href="https://leafletjs.com/" style="color: white;">Leaflet.js</a> library
          </p>
        </div>
      </div>
    `;
    console.log('Static map displayed (Leaflet not available)');
  }

  /**
   * Create popup content for map marker
   * @returns {string} HTML popup content
   */
  function createPopupContent() {
    return `
      <div class="map-popup" style="
        min-width: 250px;
        font-family: Arial, sans-serif;
      ">
        <h4 style="margin: 0 0 0.5rem 0; color: #333;">${locationData.name}</h4>
        <p style="margin: 0.25rem 0; color: #666; font-size: 0.9rem;">
          📍 ${locationData.address}
        </p>
        <p style="margin: 0.25rem 0; color: #666; font-size: 0.9rem;">
          📞 <a href="tel:${locationData.phone}" style="color: #667eea; text-decoration: none;">
            ${locationData.phone}
          </a>
        </p>
        <p style="margin: 0.25rem 0; color: #666; font-size: 0.9rem;">
          ✉️ <a href="mailto:${locationData.email}" style="color: #667eea; text-decoration: none;">
            ${locationData.email}
          </a>
        </p>
      </div>
    `;
  }

  /**
   * Update marker location
   * @param {number} lat - Latitude
   * @param {number} lng - Longitude
   */
  function updateLocation(lat, lng) {
    locationData.lat = lat;
    locationData.lng = lng;

    if (mapInstance && markerInstance) {
      markerInstance.setLatLng([lat, lng]);
      mapInstance.setView([lat, lng], DEFAULT_ZOOM);
      markerInstance.setPopupContent(createPopupContent());
    }
  }

  /**
   * Get current location data
   * @returns {Object} Location information
   */
  function getLocation() {
    return { ...locationData };
  }

  /**
   * Public API
   */
  return {
    init,
    updateLocation,
    getLocation,
    initializeLeafletMap,
    initializeStaticMap
  };
})();

/**
 * Initialize map module (legacy function for backward compatibility)
 */
function initializeMap() {
  MapModule.init();
}

/**
 * Display embedded map (legacy function)
 * @param {HTMLElement} container - Map container element
 */
function displayEmbeddedMap(container) {
  MapModule.init();
}

/**
 * Map provider options reference
 * @type {Object}
 */
const mapProviders = {
  openstreetmap: {
    name: 'OpenStreetMap',
    library: 'Leaflet',
    url: 'https://leafletjs.com/'
  },
  google: {
    name: 'Google Maps',
    library: 'Google Maps API',
    url: 'https://developers.google.com/maps'
  },
  mapbox: {
    name: 'Mapbox',
    library: 'Mapbox GL JS',
    url: 'https://docs.mapbox.com/'
  }
};

// Export to window for use in other modules
window.MapModule = MapModule;

