/**
 * Simulation Engine
 * 
 * Auto-generates patient arrivals and queue activity for demo mode.
 * Controlled by config.simulation settings.
 */
import config from '../config';

const FIRST_NAMES = [
  'Sarah', 'James', 'Maria', 'David', 'Emily', 'Michael', 'Priya', 'Carlos',
  'Jennifer', 'Robert', 'Aisha', 'Daniel', 'Lisa', 'William', 'Fatima',
  'Andrew', 'Rachel', 'Thomas', 'Yuki', 'Alexander', 'Nina', 'Hassan',
  'Olivia', 'Benjamin', 'Sophia', 'Nathan', 'Isabella', 'Kenji', 'Amara',
  'Lucas',
];

const LAST_NAMES = [
  'Chen', 'Rodriguez', 'Patel', 'Williams', 'Kim', 'Singh', 'Brown',
  'Martinez', 'Anderson', 'Nakamura', 'Johnson', 'Garcia', 'Lee',
  'Thompson', 'Ahmed', 'Taylor', 'Hernandez', 'Moore', 'Clark', 'Lewis',
];

function randomPhone() {
  const area = Math.floor(Math.random() * 900) + 100;
  const mid = Math.floor(Math.random() * 900) + 100;
  const end = Math.floor(Math.random() * 9000) + 1000;
  return `(${area}) ${mid}-${end}`;
}

function randomName() {
  const first = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
  const last = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
  return `${first} ${last}`;
}

export function generateRandomPatient() {
  return {
    name: randomName(),
    phone: randomPhone(),
  };
}

/**
 * Creates a simulation runner that auto-generates queue activity.
 * @param {Function} onAddPatient - Callback when a patient should be added
 * @param {Function} onAdvanceQueue - Callback when queue should advance
 * @returns {{ start: Function, stop: Function, isRunning: Function }}
 */
export function createSimulation(onAddPatient, onAdvanceQueue) {
  let arrivalTimer = null;
  let advanceTimer = null;
  let running = false;
  let patientCount = 0;

  function start() {
    if (!config.demoMode || !config.simulation.enabled) return;
    if (running) return;
    running = true;

    arrivalTimer = setInterval(() => {
      if (patientCount >= config.simulation.maxSimulatedPatients) {
        clearInterval(arrivalTimer);
        return;
      }
      const patient = generateRandomPatient();
      onAddPatient(patient);
      patientCount++;
    }, config.simulation.patientArrivalInterval);

    advanceTimer = setInterval(() => {
      onAdvanceQueue();
    }, config.simulation.queueAdvanceInterval);
  }

  function stop() {
    running = false;
    if (arrivalTimer) clearInterval(arrivalTimer);
    if (advanceTimer) clearInterval(advanceTimer);
    arrivalTimer = null;
    advanceTimer = null;
  }

  function isRunning() {
    return running;
  }

  return { start, stop, isRunning };
}

/**
 * Seed initial patients for demo mode.
 * Returns an array of patient data to pre-populate the queue.
 */
export function getSeedPatients() {
  return [
    { name: 'Sarah Chen', phone: '(415) 555-0101' },
    { name: 'James Rodriguez', phone: '(415) 555-0102' },
    { name: 'Maria Patel', phone: '(415) 555-0103' },
    { name: 'David Kim', phone: '(415) 555-0104' },
    { name: 'Emily Anderson', phone: '(415) 555-0105' },
  ];
}
