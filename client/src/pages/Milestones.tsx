import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/useToast';
import { getMilestones } from '@/api/milestones';
import { Trophy, Sparkles, Heart, Zap } from 'lucide-react';

interface Milestone {
  id: string;
  name: string;
  description: string;
  daysRequired: number;
  achieved: boolean;
  achievedDate?: string;
  icon: string;
  reward: string;
}

export function Milestones() {
  const { toast } = useToast();
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMilestones = async () => {
      try {
        setLoading(true);
        const data = await getMilestones();
        setMilestones(data);
      } catch (error) {
        console.error('Error loading milestones:', error);
        toast({
          title: 'Error',
          description: 'Failed to load milestones',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    loadMilestones();
  }, [toast]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'trophy':
        return <Trophy className="h-6 w-6" />;
      case 'sparkles':
        return <Sparkles className="h-6 w-6" />;
      case 'heart':
        return <Heart className="h-6 w-6" />;
      case 'zap':
        return <Zap className="h-6 w-6" />;
      default:
        return <Trophy className="h-6 w-6" />;
    }
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Your Milestones</h1>
        <p className="text-muted-foreground">Celebrate your achievements on your quit journey</p>
      </div>

      <div className="space-y-4">
        {milestones.map((milestone, index) => (
          <Card
            key={milestone.id}
            className={`backdrop-blur-sm border-primary/10 transition-all duration-300 ${
              milestone.achieved
                ? 'bg-gradient-to-br from-green-50 to-green-50/50 dark:from-green-950/20 dark:to-green-950/10 border-green-200/50 dark:border-green-800/30'
                : 'bg-card/95'
            }`}
          >
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-lg ${
                    milestone.achieved
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-600'
                      : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  {getIcon(milestone.icon)}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold">{milestone.name}</h3>
                    {milestone.achieved && (
                      <Badge className="bg-green-600 hover:bg-green-700">Achieved</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{milestone.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-muted-foreground">
                      {milestone.daysRequired} days required
                    </span>
                    {milestone.achieved && milestone.achievedDate && (
                      <span className="text-green-600 font-medium">
                        Achieved on {milestone.achievedDate}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 p-2 rounded bg-secondary/50 border border-primary/10">
                    <p className="text-sm font-medium">🎁 Reward: {milestone.reward}</p>
                  </div>
                </div>

                {!milestone.achieved && (
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {milestone.daysRequired}
                    </div>
                    <p className="text-xs text-muted-foreground">days to go</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}