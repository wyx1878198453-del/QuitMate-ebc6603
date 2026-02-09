import api from './api';

// Description: Get all milestones
// Endpoint: GET /api/milestones
// Request: {}
// Response: { milestones: Array<{ id: string, name: string, description: string, daysRequired: number, achieved: boolean, achievedDate?: string, icon: string, reward: string }> }
export const getMilestones = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: '1',
          name: '24 Hours Smoke-Free',
          description: 'You made it through your first day! This is a huge accomplishment.',
          daysRequired: 1,
          achieved: true,
          achievedDate: 'Jan 15, 2024',
          icon: 'trophy',
          reward: 'Unlock "First Step" badge',
        },
        {
          id: '2',
          name: '1 Week Smoke-Free',
          description: 'Seven days of freedom! Your body is already starting to heal.',
          daysRequired: 7,
          achieved: true,
          achievedDate: 'Jan 22, 2024',
          icon: 'sparkles',
          reward: 'Unlock "Week Warrior" badge',
        },
        {
          id: '3',
          name: '2 Weeks Smoke-Free',
          description: 'Two weeks down! Your cravings are getting easier to manage.',
          daysRequired: 14,
          achieved: false,
          icon: 'heart',
          reward: 'Unlock "Halfway There" badge',
        },
        {
          id: '4',
          name: '1 Month Smoke-Free',
          description: 'A full month! You\'re proving to yourself that you can do this.',
          daysRequired: 30,
          achieved: false,
          icon: 'zap',
          reward: 'Unlock "Month Master" badge',
        },
        {
          id: '5',
          name: '3 Months Smoke-Free',
          description: 'Three months! Your health improvements are becoming noticeable.',
          daysRequired: 90,
          achieved: false,
          icon: 'trophy',
          reward: 'Unlock "Transformation" badge',
        },
        {
          id: '6',
          name: '6 Months Smoke-Free',
          description: 'Half a year! You\'re well on your way to a smoke-free life.',
          daysRequired: 180,
          achieved: false,
          icon: 'sparkles',
          reward: 'Unlock "Unstoppable" badge',
        },
        {
          id: '7',
          name: '1 Year Smoke-Free',
          description: 'One year! You\'ve completely transformed your life. Congratulations!',
          daysRequired: 365,
          achieved: false,
          icon: 'heart',
          reward: 'Unlock "Legend" badge',
        },
      ]);
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/milestones');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};