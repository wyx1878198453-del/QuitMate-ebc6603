import api from './api';

// Description: Submit onboarding data
// Endpoint: POST /api/onboarding
// Request: { cigarettesPerDay: number, yearsSmoking: number, quitDate: string, motivationLevel: number, healthConditions: string, communicationFrequency: string, avatarStyle: string }
// Response: { success: boolean, message: string, quitPlan: Object }
export const submitOnboarding = (data: any) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Onboarding completed successfully',
        quitPlan: {
          quitDate: 'Today',
          dailyGoals: ['Stay smoke-free', 'Drink water', 'Exercise'],
        },
      });
    }, 1000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/onboarding', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};