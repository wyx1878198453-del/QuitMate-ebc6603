import api from './api';

// Description: Get quit statistics
// Endpoint: GET /api/quit-stats
// Request: {}
// Response: { daysSmokeFreee: number, cigarettesAvoided: number, moneySaved: number, nextMilestone: string, milestonesAchieved: number }
export const getQuitStats = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        daysSmokeFreee: 42,
        cigarettesAvoided: 840,
        moneySaved: 210,
        nextMilestone: '1 Month Smoke-Free',
        milestonesAchieved: 2,
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/quit-stats');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};