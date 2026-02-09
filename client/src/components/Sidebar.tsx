import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Home,
  MessageCircle,
  TrendingUp,
  Calendar,
  Heart,
  Settings,
  Trophy,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  path: string;
}

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const navItems: NavItem[] = [
    { label: 'Home', icon: <Home className="h-5 w-5" />, path: '/' },
    { label: 'Chat Support', icon: <MessageCircle className="h-5 w-5" />, path: '/chat' },
    { label: 'Progress', icon: <TrendingUp className="h-5 w-5" />, path: '/progress' },
    { label: 'Quit Plan', icon: <Calendar className="h-5 w-5" />, path: '/quit-plan' },
    { label: 'Health Data', icon: <Heart className="h-5 w-5" />, path: '/health-insights' },
    { label: 'Milestones', icon: <Trophy className="h-5 w-5" />, path: '/milestones' },
    { label: 'Settings', icon: <Settings className="h-5 w-5" />, path: '/settings' },
  ];

  return (
    <aside
      className={cn(
        'fixed left-0 top-16 h-[calc(100vh-4rem)] bg-gradient-to-b from-card to-card/50 border-r border-primary/10 backdrop-blur-sm transition-all duration-300 z-40',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      <div className="flex flex-col h-full">
        {/* Navigation Items */}
        <nav className="flex-1 space-y-2 p-4">
          {navItems.map((item) => (
            <Button
              key={item.path}
              onClick={() => navigate(item.path)}
              variant={location.pathname === item.path ? 'default' : 'ghost'}
              className={cn(
                'w-full justify-start gap-3 transition-all duration-200',
                location.pathname === item.path &&
                  'bg-gradient-to-r from-primary to-primary/80 text-primary-foreground'
              )}
            >
              {item.icon}
              {!collapsed && <span>{item.label}</span>}
            </Button>
          ))}
        </nav>

        {/* Collapse Button */}
        <div className="p-4 border-t border-primary/10">
          <Button
            onClick={() => setCollapsed(!collapsed)}
            variant="outline"
            size="icon"
            className="w-full"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </aside>
  );
}