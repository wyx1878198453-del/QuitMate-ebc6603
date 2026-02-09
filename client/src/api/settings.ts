import api from './api';

// Description: Get user settings
// Endpoint: GET /api/settings
// Request: {}
// Response: { messageFrequency: string, preferredTime: string, avatarVisible: boolean, healthDataSharing: boolean, communicationStyle: string, language: string, notifications: boolean }
export const getSettings = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        messageFrequency: 'daily',
        preferredTime: '09:00',
        avatarVisible: true,
        healthDataSharing: true,
        communicationStyle: 'casual',
        language: 'en',
        notifications: true,
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/settings');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

interface Settings {
  messageFrequency?: string;
  preferredTime?: string;
  avatarVisible?: boolean;
  healthDataSharing?: boolean;
  communicationStyle?: string;
  language?: string;
  notifications?: boolean;
}

interface SettingsResponse {
  success: boolean;
  message: string;
}

// Description: Update user settings
// Endpoint: PUT /api/settings
// Request: { messageFrequency: string, preferredTime: string, avatarVisible: boolean, healthDataSharing: boolean, communicationStyle: string, language: string, notifications: boolean }
// Response: { success: boolean, message: string }
export const updateSettings = (settings: Settings): Promise<SettingsResponse> => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Settings updated successfully',
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put('/api/settings', settings);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};