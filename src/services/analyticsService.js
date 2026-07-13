/**
 * Analytics Service
 * 
 * Future FastAPI endpoints:
 *   GET /api/v1/analytics/daily      → getDailyStats()
 *   GET /api/v1/analytics/weekly     → getWeeklyTrends()
 *   GET /api/v1/analytics/peak-hours → getPeakHours()
 *   GET /api/v1/analytics/overview   → getOverview()
 */
import config from '../config';
import apiClient from '../api/client';

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const MockAnalyticsService = {
  async getDailyStats() {
    await delay(300);
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map(day => ({
      day,
      patients: Math.floor(Math.random() * 30) + 25,
      avgWait: Math.floor(Math.random() * 10) + 8,
      completed: Math.floor(Math.random() * 28) + 22,
    }));
  },

  async getWeeklyTrends() {
    await delay(300);
    const weeks = [];
    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i * 7);
      weeks.push({
        week: `W${12 - i}`,
        date: date.toISOString().split('T')[0],
        patients: Math.floor(Math.random() * 80) + 140,
        efficiency: Math.floor(Math.random() * 15) + 80,
        avgServiceTime: Math.floor(Math.random() * 5) + 10,
      });
    }
    return weeks;
  },

  async getPeakHours() {
    await delay(200);
    const hours = [];
    for (let h = 8; h <= 17; h++) {
      hours.push({
        hour: `${h}:00`,
        hourNum: h,
        monday: Math.floor(Math.random() * 10) + 2,
        tuesday: Math.floor(Math.random() * 10) + 2,
        wednesday: Math.floor(Math.random() * 10) + 3,
        thursday: Math.floor(Math.random() * 10) + 2,
        friday: Math.floor(Math.random() * 8) + 2,
        avg: 0,
      });
    }
    hours.forEach(h => {
      h.avg = Math.round((h.monday + h.tuesday + h.wednesday + h.thursday + h.friday) / 5);
    });
    return hours;
  },

  async getOverview() {
    await delay(200);
    return {
      totalPatientsToday: Math.floor(Math.random() * 15) + 35,
      avgWaitTime: Math.floor(Math.random() * 5) + 9,
      queueEfficiency: Math.floor(Math.random() * 10) + 88,
      peakHour: '10:00 AM',
      totalPatientsWeek: Math.floor(Math.random() * 50) + 200,
      satisfactionScore: (Math.random() * 0.5 + 4.3).toFixed(1),
    };
  },
};

const LiveAnalyticsService = {
  getDailyStats: () => apiClient.get('/analytics/daily'),
  getWeeklyTrends: () => apiClient.get('/analytics/weekly'),
  getPeakHours: () => apiClient.get('/analytics/peak-hours'),
  getOverview: () => apiClient.get('/analytics/overview'),
};

const analyticsService = config.demoMode ? MockAnalyticsService : LiveAnalyticsService;
export default analyticsService;
