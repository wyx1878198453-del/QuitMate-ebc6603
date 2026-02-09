# QuitMate Component Structure & Architecture

## Component Hierarchy

```
App
├── AuthProvider
│   └── ThemeProvider
│       └── Router
│           ├── Login (public)
│           ├── Register (public)
│           ├── Onboarding (protected)
│           └── ProtectedRoute
│               └── Layout
│                   ├── Header
│                   ├── Sidebar
│                   ├── Main Content (Outlet)
│                   │   ├── Home
│                   │   ├── Chat
│                   │   ├── Progress
│                   │   ├── QuitPlan
│                   │   ├── HealthInsights
│                   │   ├── Settings
│                   │   └── Milestones
│                   └── Footer
```

## Page Components

### Home.tsx
**Purpose**: Dashboard showing quick stats and navigation
**Props**: None
**State**:
- `stats`: QuitStats
- `progress`: UserProgress
- `loading`: boolean

**Features**:
- Quick stats cards (days, cigarettes, money)
- Avatar display with progress stage
- Quick action buttons
- Daily motivation message
- Next milestone countdown

### Onboarding.tsx
**Purpose**: Multi-step user setup flow
**Props**: None
**State**:
- `step`: number (1-6)
- `formData`: Partial<OnboardingData>
- `loading`: boolean

**Features**:
- 6-step form wizard
- Progress bar
- Form validation
- Navigation between steps
- Data submission

### Chat.tsx
**Purpose**: Real-time chat interface with AI agent
**Props**: None
**State**:
- `messages`: Message[]
- `input`: string
- `loading`: boolean
- `initialLoading`: boolean

**Features**:
- Message display with timestamps
- Auto-scroll to latest message
- Message sending with loading state
- Chat history loading
- User and bot message differentiation

### Progress.tsx
**Purpose**: Detailed progress tracking and visualization
**Props**: None
**State**:
- `data`: ProgressData
- `loading`: boolean

**Features**:
- Main stats display
- Craving trend chart (Line chart)
- Health improvements grid
- Milestone tracking
- Progress visualization

### QuitPlan.tsx
**Purpose**: Display personalized quit plan
**Props**: None
**State**:
- `plan`: QuitPlanData
- `loading`: boolean

**Features**:
- Quit date display
- Daily goals checklist
- Timeline with phases
- Trigger identification
- Replacement activities
- Visual phase progression

### HealthInsights.tsx
**Purpose**: Wearable device data visualization
**Props**: None
**State**:
- `data`: HealthData
- `loading`: boolean

**Features**:
- Heart rate monitoring with chart
- Sleep quality tracking with chart
- Activity metrics display
- Stress level monitoring with chart
- Multiple data visualizations

### Settings.tsx
**Purpose**: User preferences and customization
**Props**: None
**State**:
- `settings`: SettingsData
- `loading`: boolean
- `saving`: boolean

**Features**:
- Message frequency selection
- Avatar visibility toggle
- Communication style selection
- Health data sharing toggle
- Language selection
- Notification settings
- Save functionality

### Milestones.tsx
**Purpose**: Achievement tracking and celebration
**Props**: None
**State**:
- `milestones`: Milestone[]
- `loading`: boolean

**Features**:
- Milestone list display
- Achievement status indicators
- Reward display
- Days to next milestone
- Icon-based visual representation

## Reusable Components

### Sidebar.tsx
**Purpose**: Collapsible navigation sidebar
**Props**: None
**State**:
- `collapsed`: boolean

**Features**:
- Navigation items with icons
- Active route highlighting
- Collapse/expand toggle
- Smooth transitions

### AvatarDisplay.tsx
**Purpose**: Dynamic avatar showing progress stage
**Props**:
- `stage`: string (awakening, growing-stronger, etc.)

**Features**:
- Emoji-based avatar
- Stage description
- Bounce animation
- Stage mapping

## UI Components (from shadcn)

Used throughout the application:
- Button
- Card (CardContent, CardDescription, CardHeader, CardTitle)
- Input
- Label
- RadioGroup, RadioGroupItem
- Slider
- Switch
- Badge
- Progress
- ScrollArea
- Tabs
- Dialog
- Alert
- Separator
- Skeleton
- Toast/Toaster

## API Integration

### API Functions Structure

Each API file follows this pattern:

```typescript
// Description: What the API does
// Endpoint: HTTP method and path
// Request: Request body structure
// Response: Response structure

export const functionName = (params) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockData);
    }, 500);
  });
  
  // Uncomment for actual API call
  // try {
  //   return await api.get/post/put/delete('/api/path', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};
```

### API Files

1. **quitStats.ts** - Quit statistics
2. **progress.ts** - User progress and detailed metrics
3. **chat.ts** - Chat messages and history
4. **quitPlan.ts** - Personalized quit plan
5. **healthInsights.ts** - Health data from wearables
6. **settings.ts** - User settings management
7. **milestones.ts** - Milestone achievements
8. **onboarding.ts** - Onboarding data submission

## State Management

### Global State (Context)
- **AuthContext**: User authentication state
- **ThemeProvider**: Dark/light mode

### Local State (useState)
- Page-specific data (stats, progress, etc.)
- UI state (loading, collapsed sidebar, etc.)
- Form state (using react-hook-form)

### Form Management
- **react-hook-form**: Efficient form handling
- Used in: Onboarding, Settings, Chat input

## Styling Approach

### Tailwind CSS
- Utility-first CSS framework
- Custom theme configuration
- Dark mode support
- Responsive design utilities

### Color System
- Primary: Main brand color
- Secondary: Background and secondary elements
- Accent: Special highlights
- Destructive: Error and warning states
- Muted: Disabled and secondary text

### Animations
- Tailwind built-in animations
- Custom animations in tailwind.config.js
- Smooth transitions on all interactive elements
- Loading spinners and bounce effects

## Data Flow

```
Component
  ↓
useEffect (on mount)
  ↓
API Function (mock or real)
  ↓
setState (data)
  ↓
Render with data
  ↓
User Interaction
  ↓
Event Handler
  ↓
API Function (if needed)
  ↓
setState (updated data)
  ↓
Re-render
```

## Error Handling

All components implement:
1. Try-catch blocks in useEffect
2. Error state management
3. Toast notifications for errors
4. Fallback UI for error states
5. Proper error logging

## Performance Optimizations

1. **Lazy Loading**: Components loaded on demand
2. **Memoization**: React.memo for expensive components
3. **Dependency Arrays**: Proper useEffect dependencies
4. **Code Splitting**: Route-based code splitting
5. **Image Optimization**: Emoji avatars (lightweight)

## Accessibility Features

1. **Semantic HTML**: Proper heading hierarchy
2. **ARIA Labels**: On interactive elements
3. **Keyboard Navigation**: Tab and Enter support
4. **Color Contrast**: WCAG AA compliance
5. **Focus States**: Visible focus indicators
6. **Loading States**: Clear loading indicators

## Testing Considerations

Each component can be tested for:
1. Rendering with mock data
2. User interactions (clicks, form submissions)
3. Loading and error states
4. Responsive behavior
5. Accessibility compliance

## Future Enhancements

1. **Real-time Updates**: WebSocket for chat
2. **Animations**: More sophisticated animations
3. **Offline Support**: Service workers
4. **PWA Features**: Install prompt, offline mode
5. **Advanced Charts**: More chart types and interactions
6. **Voice Support**: Voice messages and commands
7. **Notifications**: Push notifications
8. **Analytics**: User behavior tracking

## Dependencies

### Core
- react
- react-router-dom
- react-hook-form

### UI
- shadcn/ui components
- lucide-react (icons)
- tailwindcss

### Data Visualization
- recharts

### Utilities
- axios (API requests)
- json-bigint (JSON parsing)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Metrics

- **First Contentful Paint**: < 2s
- **Time to Interactive**: < 3s
- **Lighthouse Score**: 90+
- **Bundle Size**: Optimized with code splitting

## Deployment Considerations

1. Build optimization
2. Environment variables
3. API endpoint configuration
4. Error tracking setup
5. Analytics integration
6. Performance monitoring