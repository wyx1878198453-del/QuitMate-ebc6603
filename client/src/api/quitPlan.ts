import api from './api';

// Description: Get the personalized quit plan
// Endpoint: GET /api/quit-plan
// Request: {}
// Response: { quitDate: string, timeline: Array, triggers: Array, replacementActivities: Array, dailyGoals: Array }
export const getQuitPlan = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        quitDate: 'January 15, 2024',
        timeline: [
          {
            phase: 'Days 1-3: The Awakening',
            duration: '3 days',
            goals: [
              'Get through the first 72 hours',
              'Identify your triggers',
              'Start replacement activities',
            ],
            challenges: [
              'Intense cravings',
              'Irritability and mood swings',
              'Difficulty concentrating',
            ],
          },
          {
            phase: 'Days 4-7: Growing Stronger',
            duration: '4 days',
            goals: [
              'Establish new routines',
              'Practice coping strategies',
              'Celebrate your first week',
            ],
            challenges: [
              'Lingering cravings',
              'Sleep disturbances',
              'Increased appetite',
            ],
          },
          {
            phase: 'Week 2-3: Gaining Momentum',
            duration: '2 weeks',
            goals: [
              'Build confidence',
              'Strengthen new habits',
              'Notice health improvements',
            ],
            challenges: [
              'Occasional strong cravings',
              'Social pressure',
              'Boredom',
            ],
          },
          {
            phase: 'Month 1+: Transformed',
            duration: 'Ongoing',
            goals: [
              'Maintain your progress',
              'Help others quit',
              'Enjoy your new life',
            ],
            challenges: [
              'Complacency',
              'Stress management',
              'Relapse prevention',
            ],
          },
        ],
        triggers: [
          'After meals',
          'With morning coffee',
          'During stressful situations',
          'Social gatherings',
          'While driving',
          'After work',
        ],
        replacementActivities: [
          'Take a 10-minute walk',
          'Drink a glass of water',
          'Do breathing exercises',
          'Chew sugar-free gum',
          'Call a friend',
          'Do stretching exercises',
          'Listen to music',
          'Practice meditation',
        ],
        dailyGoals: [
          'Stay smoke-free for 24 hours',
          'Drink 8 glasses of water',
          'Exercise for 30 minutes',
          'Practice one coping strategy',
          'Get 7-8 hours of sleep',
        ],
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/quit-plan');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};