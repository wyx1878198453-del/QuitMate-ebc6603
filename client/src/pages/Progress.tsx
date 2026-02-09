import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress as ProgressBar } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/useToast';
import { getProgressData } from '@/api/progress';
import { Trophy, Zap, Heart, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProgressData {
  daysSmokeFreee: number;
  cigarettesAvoided: number;
  moneySaved: number;
  healthImprovements: Array<{ label: string; value: string }>;
  milestones: Array<{ name: string; achieved: boolean; date?: string }>;
  cravingTrend: Array<{ day: number; intensity: number }>;
}

export function Progress() {
  const { toast } = useToast();
  const [data, setData] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const progressData = await getProgressData();
        setData(progressData);
      } catch (error) {
        console.error('Error loading progress:', error);
        toast({
          title: 'Error',
          description: 'Failed to load progress data',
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

  if (!data) return null;

  return (
    <div className="space-y-8 pb-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Your Progress</h1>
        <p className="text-muted-foreground">Track your journey to a smoke-free life</p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="backdrop-blur-sm bg-gradient-to-br from-card to-card/50 border-primary/10">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Days Smoke-Free</p>
              <p className="text-4xl font-bold text-primary">{data.daysSmokeFreee}</p>
              <ProgressBar value={Math.min((data.daysSmokeFreee / 365) * 100, 100)} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-sm bg-gradient-to-br from-card to-card/50 border-primary/10">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Cigarettes Avoided</p>
              <p className="text-4xl font-bold text-orange-600">{data.cigarettesAvoided}</p>
              <p className="text-xs text-muted-foreground">That's amazing!</p>
            </div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-sm bg-gradient-to-br from-card to-card/50 border-primary/10">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Money Saved</p>
              <p className="text-4xl font-bold text-green-600">${data.moneySaved}</p>
              <p className="text-xs text-muted-foreground">Invest in yourself!</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Craving Trend Chart */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Craving Intensity Trend
          </CardTitle>
          <CardDescription>Your cravings are decreasing over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.cravingTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="intensity"
                stroke="var(--primary)"
                strokeWidth={2}
                dot={{ fill: 'var(--primary)', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Health Improvements */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500" />
            Health Improvements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.healthImprovements.map((improvement, index) => (
              <div key={index} className="p-4 rounded-lg bg-secondary/50 border border-primary/10">
                <p className="text-sm text-muted-foreground">{improvement.label}</p>
                <p className="text-2xl font-bold text-primary mt-1">{improvement.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Milestones */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            Milestones
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data.milestones.map((milestone, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 border border-primary/10">
                <div className="flex items-center gap-3">
                  {milestone.achieved ? (
                    <Zap className="h-5 w-5 text-yellow-500" />
                  ) : (
                    <div className="h-5 w-5 rounded-full border-2 border-muted-foreground" />
                  )}
                  <span className={milestone.achieved ? 'font-semibold' : 'text-muted-foreground'}>
                    {milestone.name}
                  </span>
                </div>
                {milestone.achieved && (
                  <Badge variant="default" className="bg-green-600">
                    {milestone.date}
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}