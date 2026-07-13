/**
 * Queue Context — Global state management for queue operations.
 * 
 * All queue mutations go through the service layer.
 * UI components consume state via useQueue() hook.
 */
import { createContext, useContext, useReducer, useEffect, useCallback, useRef } from 'react';
import queueService from '../services/queueService';
import { createSimulation, getSeedPatients } from '../services/simulation';
import config from '../config';

const QueueContext = createContext(null);

const initialState = {
  patients: [],
  stats: {
    waiting: 0,
    currentPatient: null,
    completedToday: 0,
    avgWaitTime: 0,
    totalInQueue: 0,
  },
  loading: true,
  error: null,
};

function queueReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_QUEUE':
      return { ...state, patients: action.payload, loading: false, error: null };
    case 'SET_STATS':
      return { ...state, stats: action.payload };
    case 'ADD_PATIENT':
      return { ...state, patients: [...state.patients, action.payload] };
    case 'UPDATE_PATIENT':
      return {
        ...state,
        patients: state.patients.map(p =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case 'REFRESH':
      return { ...state, patients: action.payload.patients, stats: action.payload.stats };
    default:
      return state;
  }
}

export function QueueProvider({ children }) {
  const [state, dispatch] = useReducer(queueReducer, initialState);
  const simulationRef = useRef(null);
  const seededRef = useRef(false);

  const refreshQueue = useCallback(async () => {
    try {
      const [patients, stats] = await Promise.all([
        queueService.getQueue(),
        queueService.getStats(),
      ]);
      dispatch({ type: 'REFRESH', payload: { patients, stats } });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  }, []);

  const joinQueue = useCallback(async (patientData) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const patient = await queueService.joinQueue(patientData);
      await refreshQueue();
      return patient;
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
      throw err;
    }
  }, [refreshQueue]);

  const callNext = useCallback(async (id) => {
    try {
      const patient = await queueService.callNext(id);
      await refreshQueue();
      return patient;
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
      throw err;
    }
  }, [refreshQueue]);

  const skipPatient = useCallback(async (id) => {
    try {
      await queueService.skipPatient(id);
      await refreshQueue();
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
      throw err;
    }
  }, [refreshQueue]);

  const completePatient = useCallback(async (id) => {
    try {
      await queueService.completePatient(id);
      await refreshQueue();
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
      throw err;
    }
  }, [refreshQueue]);

  const addWalkIn = useCallback(async (patientData) => {
    try {
      const patient = await queueService.addWalkIn(patientData);
      await refreshQueue();
      return patient;
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
      throw err;
    }
  }, [refreshQueue]);

  const getTokenStatus = useCallback(async (token) => {
    try {
      return await queueService.getTokenStatus(token);
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
      throw err;
    }
  }, []);

  // Seed initial data and start simulation
  useEffect(() => {
    async function init() {
      if (seededRef.current) return;
      seededRef.current = true;

      if (config.demoMode) {
        const seeds = getSeedPatients();
        for (const seed of seeds) {
          await queueService.joinQueue(seed);
        }
        // Call first patient
        await queueService.callNext();
      }
      await refreshQueue();

      // Start simulation
      if (config.demoMode && config.simulation.enabled) {
        simulationRef.current = createSimulation(
          async (patient) => {
            await queueService.joinQueue(patient);
            refreshQueue();
          },
          async () => {
            await queueService.callNext();
            refreshQueue();
          }
        );
        simulationRef.current.start();
      }
    }
    init();

    return () => {
      if (simulationRef.current) {
        simulationRef.current.stop();
      }
    };
  }, [refreshQueue]);

  // Periodic refresh
  useEffect(() => {
    const interval = setInterval(refreshQueue, 5000);
    return () => clearInterval(interval);
  }, [refreshQueue]);

  const value = {
    ...state,
    joinQueue,
    callNext,
    skipPatient,
    completePatient,
    addWalkIn,
    getTokenStatus,
    refreshQueue,
  };

  return (
    <QueueContext.Provider value={value}>
      {children}
    </QueueContext.Provider>
  );
}

export function useQueue() {
  const context = useContext(QueueContext);
  if (!context) {
    throw new Error('useQueue must be used within a QueueProvider');
  }
  return context;
}

export default QueueContext;
