/**
 * Clinic Service
 * 
 * Future FastAPI endpoints:
 *   GET  /api/v1/clinic          → getClinicInfo()
 *   PUT  /api/v1/clinic          → updateClinicInfo(data)
 *   GET  /api/v1/clinic/settings → getSettings()
 *   PUT  /api/v1/clinic/settings → updateSettings(data)
 */
import config from '../config';
import apiClient from '../api/client';

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

let clinicData = {
  name: config.clinic.name,
  address: config.clinic.address,
  phone: '(415) 555-0142',
  email: 'hello@downtownmedical.com',
  avgServiceTime: config.clinic.avgServiceTime,
  operatingHours: config.clinic.operatingHours,
};

let settingsData = {
  maxQueueCapacity: config.queue.maxCapacity,
  tokenPrefix: config.queue.tokenPrefix,
  notifyBeforePosition: config.queue.notifyBeforePosition,
  autoCompleteTimeout: config.queue.autoCompleteTimeout,
  enableSmsNotifications: true,
  enableEmailNotifications: false,
  allowWalkIns: true,
  showEstimatedWait: true,
  brandColor: '#3b82f6',
  logoUrl: '',
};

const MockClinicService = {
  async getClinicInfo() {
    await delay(200);
    return { ...clinicData };
  },

  async updateClinicInfo(data) {
    await delay(300);
    clinicData = { ...clinicData, ...data };
    return { ...clinicData };
  },

  async getSettings() {
    await delay(200);
    return { ...settingsData };
  },

  async updateSettings(data) {
    await delay(300);
    settingsData = { ...settingsData, ...data };
    return { ...settingsData };
  },
};

const LiveClinicService = {
  getClinicInfo: () => apiClient.get('/clinic'),
  updateClinicInfo: (data) => apiClient.put('/clinic', data),
  getSettings: () => apiClient.get('/clinic/settings'),
  updateSettings: (data) => apiClient.put('/clinic/settings', data),
};

const clinicService = config.demoMode ? MockClinicService : LiveClinicService;
export default clinicService;
