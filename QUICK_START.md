# QuitMate Frontend - Quick Start Guide

## Prerequisites

- Node.js 16+ installed
- npm or yarn package manager
- Git (for version control)

## Installation

### 1. Install Dependencies

```bash
# Install all dependencies (client, server, shared)
npm install

# Or install just client dependencies
cd client && npm install
```

### 2. Install New Packages

The following packages have been added:
```bash
cd client && npm install lucide-react react-hook-form recharts
```

## Running the Application

### Development Mode

```bash
# From root directory - runs both client and server
npm run dev

# Or run just the client
cd client && npm run dev
```

The application will be available at: **http://localhost:5173**

### Production Build

```bash
cd client && npm run build
```

## Project Structure

```
client/
├── src/
│   ├── api/              # API functions with mock data
│   ├── components/       # Reusable components
│   ├── pages/           # Page components
│   ├── contexts/        # React contexts
│   ├── hooks/           # Custom hooks
│   ├── lib/             # Utility functions
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript config
├── vite.config.ts       # Vite config
└── tailwind.config.js   # Tailwind config
```

## Key Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Dashboard with stats and quick actions |
| Chat | `/chat` | Real-time chat with AI agent |
| Progress | `/progress` | Progress tracking with charts |
| Quit Plan | `/quit-plan` | Personalized quit plan |
| Health Insights | `/health-insights` | Wearable device data |
| Settings | `/settings` | User preferences |
| Milestones | `/milestones` | Achievement tracking |
| Onboarding | `/onboarding` | Initial setup flow |

## Testing the Application

### 1. Login
- Navigate to http://localhost:5173/login
- Use test credentials (from your auth system)

### 2. Complete Onboarding
- Follow the 6-step onboarding flow
- Fill in your smoking habits and preferences

### 3. Explore Features
- **Home**: View your dashboard and quick stats
- **Chat**: Send messages to the AI agent
- **Progress**: Track your quit journey
- **Quit Plan**: View your personalized plan
- **Health Insights**: Check your health metrics
- **Settings**: Customize your preferences
- **Milestones**: View your achievements

### 4. Test Responsive Design
- Open DevTools (F12)
- Toggle device toolbar (Ctrl+Shift+M)
- Test on different screen sizes

## API Integration

### Current State
- All API functions use **mock data**
- Responses have realistic delays (500-1000ms)
- Perfect for frontend development and testing

### To Connect to Backend

1. Open any API file in `client/src/api/`
2. Uncomment the actual API call:
   ```typescript
   // try {
   //   return await api.get('/api/endpoint');
   // } catch (error) {
   //   throw new Error(error?.response?.data?.message || error.message);
   // }
   ```
3. Comment out the mock data
4. Update the endpoint path as needed

## Customization

### Change Colors
Edit `client/tailwind.config.js` to modify the color scheme

### Change Branding
- Update "QuitMate" text in `Header.tsx`
- Modify logo/icon in `Header.tsx`

### Add New Pages
1. Create new file in `client/src/pages/`
2. Add route in `client/src/App.tsx`
3. Add navigation item in `client/src/components/Sidebar.tsx`

### Modify Mock Data
Edit the API functions in `client/src/api/` to change mock responses

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use a different port
npm run dev -- --port 3000
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Rebuild TypeScript
npm run build

# Check for type errors
npx tsc --noEmit
```

### Styling Issues
```bash
# Rebuild Tailwind CSS
npm run build

# Clear Tailwind cache
rm -rf .next
npm run dev
```

## Development Tips

### 1. Use React DevTools
- Install React DevTools browser extension
- Inspect component state and props

### 2. Use Network Tab
- Open DevTools Network tab
- Monitor API calls and responses

### 3. Use Console
- Check for errors and warnings
- Use console.log for debugging

### 4. Hot Module Replacement
- Changes are automatically reflected
- No need to refresh the page

### 5. TypeScript Support
- Full type checking in IDE
- Hover over variables for type info

## Performance Tips

1. **Lazy Load Images**: Use React.lazy for heavy components
2. **Optimize Bundles**: Use code splitting
3. **Monitor Performance**: Use Lighthouse
4. **Cache Data**: Implement caching strategies
5. **Optimize Renders**: Use React.memo and useMemo

## Deployment

### Build for Production
```bash
cd client && npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=client/dist
```

### Deploy to GitHub Pages
```bash
npm run build
# Push dist folder to gh-pages branch
```

## Environment Variables

Create `.env` file in `client/` directory:
```
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=QuitMate
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run ESLint

# Shared package
npm run shared-build     # Build shared package
npm run shared-dev       # Watch shared package

# Full stack
npm run start            # Run client and server together
npm run debug            # Debug with Node inspector
```

## Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Lucide Icons](https://lucide.dev)
- [React Hook Form](https://react-hook-form.com)
- [Recharts](https://recharts.org)

## Support

For issues or questions:
1. Check the documentation
2. Review the code comments
3. Check browser console for errors
4. Review network tab for API issues

## Next Steps

1. ✅ Frontend is ready
2. 🔄 Connect to backend API
3. 🧪 Test all features
4. 📱 Test on mobile devices
5. 🚀 Deploy to production

## Happy Coding! 🎉

The QuitMate frontend is now ready for development and testing. Enjoy building an amazing smoking cessation application!