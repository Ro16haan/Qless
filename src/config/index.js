/**
 * QLine Application Configuration
 * 
 * Central configuration hub. Toggle demo mode, simulation,
 * and configure API endpoints for future backend integration.
 */

const config = {
  app: {
    name: 'QLine',
    tagline: 'Skip the Waiting Room.',
    version: '1.0.0',
  },

  /** 
   * Demo mode flag.
   * When true: uses mock services with seeded data.
   * When false: connects to real API endpoints.
   */
  demoMode: true,

  /**
   * Auto-simulation settings.
   * Generates fake patient arrivals and queue activity for demos.
   * Only active when demoMode is also true.
   */
  simulation: {
    enabled: true,
    /** Interval in ms between simulated patient arrivals */
    patientArrivalInterval: 25000,
    /** Interval in ms between simulated queue advances */
    queueAdvanceInterval: 15000,
    /** Maximum patients to auto-generate */
    maxSimulatedPatients: 30,
  },

  /**
   * API configuration.
   * Used when demoMode is false.
   */
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1',
    timeout: 10000,
  },

  /**
   * Default clinic settings (used as seed data in demo mode).
   */
  clinic: {
    name: 'Downtown Medical Center',
    address: '142 Innovation Drive, San Francisco, CA 94102',
    avgServiceTime: 12, // minutes
    operatingHours: { open: '08:00', close: '18:00' },
  },

  /**
   * Queue configuration defaults.
   */
  queue: {
    maxCapacity: 50,
    tokenPrefix: 'Q',
    notifyBeforePosition: 3,
    autoCompleteTimeout: 30, // minutes
  },
};

export default config;
