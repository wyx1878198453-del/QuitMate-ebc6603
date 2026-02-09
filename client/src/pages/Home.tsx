import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Flame, Heart, TrendingUp, Calendar, MessageCircle, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getUserProgress } from '@/api/progress';
import { getQuitStats } from '@/api/quitStats';
import { useToast } from '@/hooks/useToast';
import AvatarDisplay from '@/components/AvatarDisplay';

interface QuitStats {
  daysSmokeFreee: number;
  cigarettesAvoided: number;
  moneySaved: number;
  nextMilestone: string;
  milestonesAchieved: number;
}

interface UserProgress {
  currentStage: string;
  motivationLevel: number;
  craveCount: number;
}

export function Home() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [stats, setStats] = useState<QuitStats | null>(null);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [statsData, progressData] = await Promise.all([
          getQuitStats(),
          getUserProgress(),
        ]);
        setStats(statsData);
        setProgress(progressData);
      } catch (error) {
        console.error('Error loading home data:', error);
        toast({
          title: 'Error',
          description: 'Failed to load your data',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [toast]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Welcome Back!
        </h1>
        <p className="text-muted-foreground">Your journey to a smoke-free life continues</p>
      </div>

      {/* Avatar and Main Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Avatar Card */}
        <Card className="lg:col-span-1 backdrop-blur-sm bg-gradient-to-br from-card to-card/50 border-primary/10">
          <CardHeader>
            <CardTitle className="text-lg">Your Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <AvatarDisplay stage={progress?.currentStage || 'awakening'} />
            <div className="text-center space-y-2">
              <p className="text-3xl font-bold text-primary">{stats?.daysSmokeFreee || 0}</p>
              <p className="text-sm text-muted-foreground">Days Smoke-Free</p>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card className="backdrop-blur-sm bg-gradient-to-br from-card to-card/50 border-primary/10">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Cigarettes Avoided</p>
                    <p className="text-2xl font-bold text-primary">{stats?.cigarettesAvoided || 0}</p>
                  </div>
                  <Flame className="h-8 w-8 text-orange-500 opacity-50" />
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-gradient-to-br from-card to-card/50 border-primary/10">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Money Saved</p>
                    <p className="text-2xl font-bold text-green-600">${stats?.moneySaved || 0}</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-500 opacity-50" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Next Milestone */}
          <Card className="backdrop-blur-sm bg-gradient-to-br from-card to-card/50 border-primary/10">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">Next Milestone</p>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="text-lg font-semibold">{stats?.nextMilestone}</p>
                <Progress value={(progress?.motivationLevel || 0) * 10} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Button
          onClick={() => navigate('/chat')}
          className="h-24 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300"
        >
          <MessageCircle className="h-6 w-6" />
          <span>Chat Support</span>
        </Button>

        <Button
          onClick={() => navigate('/quit-plan')}
          variant="outline"
          className="h-24 flex flex-col items-center justify-center gap-2 border-primary/20 hover:bg-primary/5 transition-all duration-300"
        >
          <Calendar className="h-6 w-6" />
          <span>View Plan</span>
        </Button>

        <Button
          onClick={() => navigate('/health-insights')}
          variant="outline"
          className="h-24 flex flex-col items-center justify-center gap-2 border-primary/20 hover:bg-primary/5 transition-all duration-300"
        >
          <Heart className="h-6 w-6" />
          <span>Health Data</span>
        </Button>

        <Button
          onClick={() => navigate('/settings')}
          variant="outline"
          className="h-24 flex flex-col items-center justify-center gap-2 border-primary/20 hover:bg-primary/5 transition-all duration-300"
        >
          <Settings className="h-6 w-6" />
          <span>Settings</span>
        </Button>
      </div>

      {/* Motivation Section */}
      <Card className="backdrop-blur-sm bg-gradient-to-br from-blue-50 to-blue-50/50 dark:from-blue-950/20 dark:to-blue-950/10 border-blue-200/50 dark:border-blue-800/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500" />
            Daily Motivation
          </CardTitle>
          <CardDescription>You're doing amazing! Keep pushing forward.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-lg italic text-foreground/80">
            "Every cigarette you don't smoke is a victory. Your body is healing, your mind is strengthening, and your future is getting brighter."
          </p>
        </CardContent>
      </Card>
    </div>
  );
}