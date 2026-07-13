/**
 * Queue Service Interface
 * 
 * Defines the contract for queue operations.
 * In demo mode: uses MockQueueService.
 * In production: uses LiveQueueService (connects to FastAPI).
 * 
 * Future FastAPI endpoints this mirrors:
 *   GET    /api/v1/queue              → getQueue()
 *   GET    /api/v1/queue/stats        → getStats()
 *   POST   /api/v1/queue/join         → joinQueue(patientData)
 *   POST   /api/v1/queue/call-next    → callNext()
 *   PATCH  /api/v1/queue/:id/skip     → skipPatient(id)
 *   PATCH  /api/v1/queue/:id/complete → completePatient(id)
 *   POST   /api/v1/queue/walk-in      → addWalkIn(patientData)
 *   GET    /api/v1/queue/token/:token → getTokenStatus(token)
 */
import config from '../config';
import apiClient from '../api/client';

// ─── Mock Data Store ────────────────────────────────────────
let tokenCounter = 0;
let patients = [];
let completedToday = 0;
let totalWaitTime = 0;
let completedCount = 0;

function generateToken() {
  tokenCounter++;
  return `${config.queue.tokenPrefix}${String(tokenCounter).padStart(3, '0')}`;
}

function createPatient(data) {
  return {
    id: crypto.randomUUID(),
    token: generateToken(),
    name: data.name,
    phone: data.phone,
    status: 'waiting', // waiting | called | in-progress | completed | skipped
    joinedAt: new Date().toISOString(),
    calledAt: null,
    completedAt: null,
    estimatedWait: null,
  };
}

function recalculateWaits() {
  const waiting = patients.filter(p => p.status === 'waiting');
  waiting.forEach((p, i) => {
    p.estimatedWait = (i + 1) * config.clinic.avgServiceTime;
  });
}

// ─── Mock Queue Service ─────────────────────────────────────
const MockQueueService = {
  async getQueue() {
    await delay(200);
    return [...patients];
  },

  async getStats() {
    await delay(100);
    const waiting = patients.filter(p => p.status === 'waiting').length;
    const currentPatient = patients.find(p => p.status === 'called' || p.status === 'in-progress');
    const avgWait = completedCount > 0 ? Math.round(totalWaitTime / completedCount) : 0;
    
    return {
      waiting,
      currentPatient: currentPatient || null,
      completedToday,
      avgWaitTime: avgWait,
      totalInQueue: patients.filter(p => p.status === 'waiting' || p.status === 'called' || p.status === 'in-progress').length,
    };
  },

  async joinQueue(patientData) {
    await delay(300);
    const patient = createPatient(patientData);
    patients.push(patient);
    recalculateWaits();
    return patient;
  },

  async callNext(id) {
    await delay(200);
    // Complete current called patient first
    const current = patients.find(p => p.status === 'called' || p.status === 'in-progress');
    if (current) {
      current.status = 'completed';
      current.completedAt = new Date().toISOString();
      completedToday++;
      const waitMs = new Date(current.completedAt) - new Date(current.joinedAt);
      totalWaitTime += Math.round(waitMs / 60000);
      completedCount++;
    }

    // Call next waiting patient (or specific one by ID if provided)
    const next = id
      ? patients.find(p => p.id === id && p.status === 'waiting')
      : patients.find(p => p.status === 'waiting');
      
    if (!next) return null;
    
    next.status = 'called';
    next.calledAt = new Date().toISOString();
    recalculateWaits();
    return next;
  },

  async skipPatient(id) {
    await delay(150);
    const patient = patients.find(p => p.id === id);
    if (!patient) throw new Error('Patient not found');
    patient.status = 'skipped';
    patient.completedAt = new Date().toISOString();
    recalculateWaits();
    return patient;
  },

  async completePatient(id) {
    await delay(150);
    const patient = patients.find(p => p.id === id);
    if (!patient) throw new Error('Patient not found');
    patient.status = 'completed';
    patient.completedAt = new Date().toISOString();
    completedToday++;
    const waitMs = new Date(patient.completedAt) - new Date(patient.joinedAt);
    totalWaitTime += Math.round(waitMs / 60000);
    completedCount++;
    recalculateWaits();
    return patient;
  },

  async addWalkIn(patientData) {
    await delay(200);
    const patient = createPatient({ ...patientData });
    patients.push(patient);
    recalculateWaits();
    return patient;
  },

  async getTokenStatus(token) {
    await delay(150);
    const patient = patients.find(p => p.token === token);
    if (!patient) return null;
    
    const waiting = patients.filter(p => p.status === 'waiting');
    const position = waiting.findIndex(p => p.id === patient.id) + 1;
    const ahead = position > 0 ? position - 1 : 0;
    
    return {
      ...patient,
      position: position > 0 ? position : null,
      patientsAhead: ahead,
      estimatedWait: position > 0 ? position * config.clinic.avgServiceTime : 0,
      shouldArrive: position > 0 && position <= config.queue.notifyBeforePosition,
    };
  },

  // Used for simulation engine
  _reset() {
    tokenCounter = 0;
    patients = [];
    completedToday = 0;
    totalWaitTime = 0;
    completedCount = 0;
  },

  _getInternalState() {
    return { tokenCounter, patients, completedToday };
  },
};

// ─── Live Queue Service (Future FastAPI connection) ─────────
const LiveQueueService = {
  getQueue: () => apiClient.get('/queue'),
  getStats: () => apiClient.get('/queue/stats'),
  joinQueue: (data) => apiClient.post('/queue/join', data),
  callNext: (id) => apiClient.post('/queue/call-next', { id }),
  skipPatient: (id) => apiClient.patch(`/queue/${id}/skip`),
  completePatient: (id) => apiClient.patch(`/queue/${id}/complete`),
  addWalkIn: (data) => apiClient.post('/queue/walk-in', data),
  getTokenStatus: (token) => apiClient.get(`/queue/token/${token}`),
};

// ─── Export based on config ─────────────────────────────────
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const queueService = config.demoMode ? MockQueueService : LiveQueueService;
export default queueService;
