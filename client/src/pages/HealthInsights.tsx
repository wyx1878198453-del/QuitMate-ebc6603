import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/useToast';
import { getHealthInsights } from '@/api/healthInsights';
import { Heart, Activity, Moon, Zap, TrendingUp } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface HealthData {
  heartRate: {
    current: number;
    average: number;
    trend: Array<{ time: string; value: number }>;
  };
  sleep: {
    lastNight: number;
    average: number;
    trend: Array<{ day: string; hours: number }>;
  };
  activity: {
    steps: number;
    calories: number;
    distance: string;
  };
  stress: {
    level: string;
    trend: Array<{ day: string; level: number }>;
  };
}

export function HealthInsights() {
  const { toast } = useToast();
  const [data, setData] = useState<HealthData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const healthData = await getHealthInsights();
        setData(healthData);
      } catch (error) {
        console.error('Error loading health insights:', error);
        toast({
          title: 'Error',
          description: 'Failed to load health data',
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
        <h1 className="text-3xl font-bold">Health Insights</h1>
        <p className="text-muted-foreground">Your wearable device data and health metrics</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="backdrop-blur-sm bg-gradient-to-br from-card to-card/50 border-primary/10">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Heart Rate</p>
                <p className="text-3xl font-bold text-red-600">{data.heartRate.current}</p>
                <p className="text-xs text-muted-foreground">bpm</p>
              </div>
              <Heart className="h-8 w-8 text-red-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-sm bg-gradient-to-br from-card to-card/50 border-primary/10">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Sleep</p>
                <p className="text-3xl font-bold text-blue-600">{data.sleep.lastNight}</p>
                <p className="text-xs text-muted-foreground">hours</p>
              </div>
              <Moon className="h-8 w-8 text-blue-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-sm bg-gradient-to-br from-card to-card/50 border-primary/10">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Steps</p>
                <p className="text-3xl font-bold text-green-600">{data.activity.steps}</p>
                <p className="text-xs text-muted-foreground">today</p>
              </div>
              <Activity className="h-8 w-8 text-green-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-sm bg-gradient-to-br from-card to-card/50 border-primary/10">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Stress Level</p>
                <p className="text-3xl font-bold text-orange-600 capitalize">{data.stress.level}</p>
              </div>
              <Zap className="h-8 w-8 text-orange-500 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Heart Rate Trend */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500" />
            Heart Rate Trend
          </CardTitle>
          <CardDescription>Average: {data.heartRate.average} bpm</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.heartRate.trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="time" stroke="var(--muted-foreground)" />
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
                dataKey="value"
                stroke="var(--destructive)"
                strokeWidth={2}
                dot={{ fill: 'var(--destructive)', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Sleep Trend */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Moon className="h-5 w-5 text-blue-500" />
            Sleep Quality
          </CardTitle>
          <CardDescription>Average: {data.sleep.average} hours per night</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data.sleep.trend}>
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
              <Area
                type="monotone"
                dataKey="hours"
                fill="var(--chart-2)"
                stroke="var(--chart-2)"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Activity Stats */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-green-500" />
            Activity Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-secondary/50 border border-primary/10">
              <p className="text-sm text-muted-foreground">Steps</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{data.activity.steps}</p>
            </div>
            <div className="p-4 rounded-lg bg-secondary/50 border border-primary/10">
              <p className="text-sm text-muted-foreground">Calories Burned</p>
              <p className="text-2xl font-bold text-orange-600 mt-1">{data.activity.calories}</p>
            </div>
            <div className="p-4 rounded-lg bg-secondary/50 border border-primary/10">
              <p className="text-sm text-muted-foreground">Distance</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">{data.activity.distance}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stress Trend */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-orange-500" />
            Stress Level Trend
          </CardTitle>
          <CardDescription>Lower is better</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.stress.trend}>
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
                dataKey="level"
                stroke="var(--chart-4)"
                strokeWidth={2}
                dot={{ fill: 'var(--chart-4)', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}