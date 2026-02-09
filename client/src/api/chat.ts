import api from './api';

// Description: Send a message to the AI agent
// Endpoint: POST /api/chat/message
// Request: { message: string }
// Response: { message: string, avatar?: string }
export const sendMessage = (message: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      const responses = [
        {
          message: "That's great to hear! Remember, every moment without a cigarette is a victory. You're building new habits and your body is healing. Keep pushing forward! 💪",
          avatar: 'growing-stronger',
        },
        {
          message: "I understand cravings can be tough. Let's try a breathing exercise: Breathe in for 4 counts, hold for 4, and exhale for 4. Repeat 5 times. You've got this! 🌬️",
          avatar: 'growing-stronger',
        },
        {
          message: "Your progress is amazing! You've already avoided 840 cigarettes and saved $210. That's incredible dedication to your health! 🎉",
          avatar: 'growing-stronger',
        },
        {
          message: "When you feel a craving coming, try one of your replacement activities: go for a walk, drink water, or do some stretching. What works best for you?",
          avatar: 'growing-stronger',
        },
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      resolve(randomResponse);
    }, 1000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/chat/message', { message });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get chat history
// Endpoint: GET /api/chat/history
// Request: {}
// Response: { messages: Array<{ id: string, text: string, sender: 'user' | 'bot', timestamp: Date }> }
export const getChatHistory = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: '1',
          text: 'Hi! I just started my quit journey today.',
          sender: 'user' as const,
          timestamp: new Date(Date.now() - 3600000),
        },
        {
          id: '2',
          text: "Welcome! I'm so proud of you for taking this step. You're making the right decision for your health. Let's work together to make this journey successful! 🌟",
          sender: 'bot' as const,
          timestamp: new Date(Date.now() - 3500000),
        },
        {
          id: '3',
          text: 'I already feel a bit anxious. Is this normal?',
          sender: 'user' as const,
          timestamp: new Date(Date.now() - 1800000),
        },
        {
          id: '4',
          text: "Absolutely normal! Anxiety is a common part of nicotine withdrawal. It usually peaks in the first few days and then gradually improves. Try some relaxation techniques like deep breathing or meditation. You're doing great! 💚",
          sender: 'bot' as const,
          timestamp: new Date(Date.now() - 1700000),
        },
      ]);
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/chat/history');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};