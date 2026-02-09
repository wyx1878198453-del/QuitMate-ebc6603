import api from './api';

// Description: Get health insights from wearable devices
// Endpoint: GET /api/health-insights
// Request: {}
// Response: { heartRate: Object, sleep: Object, activity: Object, stress: Object }
export const getHealthInsights = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        heartRate: {
          current: 72,
          average: 75,
          trend: [
            { time: '12:00 AM', value: 68 },
            { time: '4:00 AM', value: 65 },
            { time: '8:00 AM', value: 72 },
            { time: '12:00 PM', value: 78 },
            { time: '4:00 PM', value: 75 },
            { time: '8:00 PM', value: 70 },
            { time: '11:59 PM', value: 68 },
          ],
        },
        sleep: {
          lastNight: 7.5,
          average: 7.2,
          trend: [
            { day: 'Mon', hours: 6.5 },
            { day: 'Tue', hours: 7 },
            { day: 'Wed', hours: 7.5 },
            { day: 'Thu', hours: 8 },
            { day: 'Fri', hours: 7.2 },
            { day: 'Sat', hours: 8.5 },
            { day: 'Sun', hours: 7.5 },
          ],
        },
        activity: {
          steps: 8432,
          calories: 520,
          distance: '6.2 km',
        },
        stress: {
          level: 'moderate',
          trend: [
            { day: 'Mon', level: 7 },
            { day: 'Tue', level: 6 },
            { day: 'Wed', level: 5 },
            { day: 'Thu', level: 4 },
            { day: 'Fri', level: 5 },
            { day: 'Sat', level: 3 },
            { day: 'Sun', level: 4 },
          ],
        },
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/health-insights');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};