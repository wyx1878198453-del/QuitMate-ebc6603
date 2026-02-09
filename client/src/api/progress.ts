import api from './api';

// Description: Get user progress data
// Endpoint: GET /api/progress
// Request: {}
// Response: { currentStage: string, motivationLevel: number, craveCount: number }
export const getUserProgress = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        currentStage: 'growing-stronger',
        motivationLevel: 8,
        craveCount: 3,
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/progress');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get detailed progress data
// Endpoint: GET /api/progress/detailed
// Request: {}
// Response: { daysSmokeFreee: number, cigarettesAvoided: number, moneySaved: number, healthImprovements: Array, milestones: Array, cravingTrend: Array }
export const getProgressData = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        daysSmokeFreee: 42,
        cigarettesAvoided: 840,
        moneySaved: 210,
        healthImprovements: [
          { label: 'Resting Heart Rate', value: '-8 bpm' },
          { label: 'Lung Function', value: '+15%' },
          { label: 'Sleep Quality', value: '+25%' },
          { label: 'Energy Levels', value: '+40%' },
        ],
        milestones: [
          { name: '24 Hours Smoke-Free', achieved: true, date: 'Day 1' },
          { name: '1 Week Smoke-Free', achieved: true, date: 'Day 7' },
          { name: '2 Weeks Smoke-Free', achieved: false },
          { name: '1 Month Smoke-Free', achieved: false },
          { name: '3 Months Smoke-Free', achieved: false },
          { name: '6 Months Smoke-Free', achieved: false },
          { name: '1 Year Smoke-Free', achieved: false },
        ],
        cravingTrend: [
          { day: 1, intensity: 9 },
          { day: 2, intensity: 8 },
          { day: 3, intensity: 7 },
          { day: 4, intensity: 6 },
          { day: 5, intensity: 5 },
          { day: 6, intensity: 4 },
          { day: 7, intensity: 3 },
          { day: 8, intensity: 3 },
          { day: 9, intensity: 2 },
          { day: 10, intensity: 2 },
        ],
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/progress/detailed');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};