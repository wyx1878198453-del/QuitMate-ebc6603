# QuitMate - AI Smoking Cessation Agent Frontend Implementation

## Overview
This is a modern, fully-functional frontend for the QuitMate AI Smoking Cessation Agent. The application provides personalized smoking cessation support through real-time conversations, wearable device integration, and adaptive visual representation.

## Project Structure

### Pages (`client/src/pages/`)
- **Home.tsx** - Dashboard with quick stats, avatar, and quick action buttons
- **Onboarding.tsx** - Multi-step onboarding flow for new users
- **Chat.tsx** - Real-time chat interface with the AI agent
- **Progress.tsx** - Detailed progress tracking with charts and milestones
- **QuitPlan.tsx** - Personalized quit plan with timeline and strategies
- **HealthInsights.tsx** - Wearable device data and health metrics visualization
- **Settings.tsx** - User preferences and customization options
- **Milestones.tsx** - Achievement tracking and celebration

### Components (`client/src/components/`)
- **Sidebar.tsx** - Collapsible navigation sidebar
- **Header.tsx** - Top navigation bar with branding and logout
- **Footer.tsx** - Footer with copyright information
- **Layout.tsx** - Main layout wrapper with sidebar and header
- **AvatarDisplay.tsx** - Dynamic avatar component showing user progress

### API Functions (`client/src/api/`)
All API functions are mocked and located in separate files:
- **quitStats.ts** - Quit statistics (days, cigarettes avoided, money saved)
- **progress.ts** - User progress data and detailed metrics
- **chat.ts** - Chat message sending and history retrieval
- **quitPlan.ts** - Personalized quit plan data
- **healthInsights.ts** - Wearable device health data
- **settings.ts** - User settings management
- **milestones.ts** - Milestone achievements
- **onboarding.ts** - Onboarding data submission

## Design Features

### Modern Styling
- **Gradient Backgrounds**: Subtle gradients from primary to background colors
- **Frosted Glass Effects**: Semi-transparent cards with backdrop blur
- **Rounded Corners**: Consistent border-radius throughout
- **Color Palette**: Flat, subtle colors with good contrast for readability
- **Animations**: Smooth transitions and Tailwind animations

### Interactive Elements
- **Hover Effects**: All buttons and cards have smooth hover states
- **Loading States**: Spinner animations during data loading
- **Form Validation**: React Hook Form for efficient form handling
- **Toast Notifications**: User feedback for actions and errors

### Responsive Design
- **Mobile-First**: Responsive grid layouts
- **Sidebar Collapse**: Sidebar can be collapsed on smaller screens
- **Flexible Grids**: Adapts from 1 to 4 columns based on screen size

## Key Features Implemented

### 1. Dashboard (Home)
- Quick stats display (days smoke-free, cigarettes avoided, money saved)
- Dynamic avatar showing current progress stage
- Quick action buttons for main features
- Daily motivation message
- Next milestone countdown

### 2. Onboarding Flow
- 6-step guided setup process
- Collects smoking habits, quit date, motivation level, health conditions
- Communication frequency preferences
- Progress bar showing completion status
- Form validation and error handling

### 3. Chat Support
- Real-time message interface
- Mock AI responses with contextual guidance
- Chat history display
- Smooth scrolling to latest messages
- Loading states during message sending

### 4. Progress Tracking
- Days smoke-free counter
- Cigarettes avoided and money saved metrics
- Health improvements display
- Craving intensity trend chart
- Milestone achievement tracking

### 5. Quit Plan
- Personalized quit timeline with phases
- Daily goals and challenges
- Smoking triggers identification
- Replacement activities suggestions
- Phase-based guidance

### 6. Health Insights
- Heart rate monitoring and trends
- Sleep quality tracking
- Activity metrics (steps, calories, distance)
- Stress level monitoring
- Interactive charts using Recharts

### 7. Settings
- Message frequency customization
- Avatar visibility toggle
- Communication style selection
- Health data sharing preferences
- Language selection
- Notification settings

### 8. Milestones
- Achievement tracking with dates
- Milestone rewards display
- Progress indicators
- Celebration messages
- Icon-based visual representation

## Mock Data Structure

All mock data is returned from API functions with realistic delays (500-1000ms) to simulate network requests. The structure matches the expected backend responses.

### Example API Response Structure
```typescript
// Chat message response
{
  message: string;
  avatar?: string;
}

// Progress data
{
  daysSmokeFreee: number;
  cigarettesAvoided: number;
  moneySaved: number;
  healthImprovements: Array<{ label: string; value: string }>;
  milestones: Array<{ name: string; achieved: boolean; date?: string }>;
  cravingTrend: Array<{ day: number; intensity: number }>;
}
```

## Navigation Structure

```
/login - Login page
/register - Registration page
/onboarding - Onboarding flow (protected)
/ - Home/Dashboard (protected)
  ├── /chat - Chat support
  ├── /progress - Progress tracking
  ├── /quit-plan - Quit plan details
  ├── /health-insights - Health data
  ├── /settings - User settings
  └── /milestones - Achievements
```

## Color Scheme

### Primary Colors
- Primary: Used for main actions and highlights
- Secondary: Used for backgrounds and secondary elements
- Accent: Used for special highlights

### Status Colors
- Green: Success, achievements, positive metrics
- Red: Destructive actions, heart rate
- Orange: Warnings, cravings, activity
- Blue: Information, sleep, calm
- Yellow: Milestones, rewards

## Typography

- **Headings**: Bold, large font sizes (3xl-4xl)
- **Subheadings**: Semibold, medium sizes (lg-xl)
- **Body Text**: Regular weight, readable sizes
- **Labels**: Small, medium weight
- **Muted Text**: Reduced opacity for secondary information

## Accessibility Features

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast compliance
- Focus states on all interactive elements
- Loading state indicators

## Performance Optimizations

- Lazy loading of components
- Mocked API responses with realistic delays
- Efficient state management with React hooks
- Optimized re-renders with proper dependency arrays
- Smooth animations using Tailwind CSS

## Future Backend Integration

To connect to the actual backend:

1. Replace mock data in API functions with actual API calls
2. Uncomment the `api.get()` and `api.post()` calls
3. Update error handling to match backend responses
4. Add authentication token management
5. Implement real-time WebSocket for chat

## Development Notes

- All components use TypeScript for type safety
- React Hook Form for efficient form handling
- Recharts for data visualization
- Lucide React for icons
- Shadcn UI for base components
- Tailwind CSS for styling

## Testing the Application

1. Start the development server: `npm run dev`
2. Navigate to http://localhost:5173
3. Login with test credentials
4. Complete onboarding flow
5. Explore all pages and features
6. Test responsive design on different screen sizes

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Known Limitations

- Mock data is static and doesn't persist between sessions
- Chat responses are randomly selected from predefined options
- Health data is simulated and not connected to real wearables
- Avatar is emoji-based (can be upgraded to SVG/image-based)

## Future Enhancements

- Real-time WebSocket chat
- Wearable device API integration
- Voice message support
- Image generation for avatars
- Push notifications
- Offline support with service workers
- Progressive Web App (PWA) features