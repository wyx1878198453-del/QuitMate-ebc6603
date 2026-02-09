import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/useToast';
import { getQuitPlan } from '@/api/quitPlan';
import { CheckCircle2, AlertCircle, Target, Lightbulb } from 'lucide-react';

interface QuitPlanData {
  quitDate: string;
  timeline: Array<{
    phase: string;
    duration: string;
    goals: string[];
    challenges: string[];
  }>;
  triggers: string[];
  replacementActivities: string[];
  dailyGoals: string[];
}

export function QuitPlan() {
  const { toast } = useToast();
  const [plan, setPlan] = useState<QuitPlanData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPlan = async () => {
      try {
        setLoading(true);
        const planData = await getQuitPlan();
        setPlan(planData);
      } catch (error) {
        console.error('Error loading quit plan:', error);
        toast({
          title: 'Error',
          description: 'Failed to load your quit plan',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    loadPlan();
  }, [toast]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!plan) return null;

  return (
    <div className="space-y-8 pb-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Your Personalized Quit Plan</h1>
        <p className="text-muted-foreground">Your customized roadmap to success</p>
      </div>

      {/* Quit Date */}
      <Card className="backdrop-blur-sm bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Your Quit Date</p>
              <p className="text-3xl font-bold text-primary">{plan.quitDate}</p>
            </div>
            <Target className="h-12 w-12 text-primary opacity-50" />
          </div>
        </CardContent>
      </Card>

      {/* Daily Goals */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-500" />
            Today's Goals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {plan.dailyGoals.map((goal, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 border border-primary/10">
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>{goal}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Timeline */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle>Your Journey Timeline</CardTitle>
          <CardDescription>What to expect at each stage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {plan.timeline.map((phase, index) => (
              <div key={index} className="relative">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    {index < plan.timeline.length - 1 && (
                      <div className="w-1 h-16 bg-gradient-to-b from-primary to-primary/20 mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-lg">{phase.phase}</h3>
                        <Badge variant="outline">{phase.duration}</Badge>
                      </div>
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm font-medium text-green-600 mb-1">Goals:</p>
                          <ul className="text-sm space-y-1 text-muted-foreground">
                            {phase.goals.map((goal, i) => (
                              <li key={i}>• {goal}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-orange-600 mb-1">Challenges:</p>
                          <ul className="text-sm space-y-1 text-muted-foreground">
                            {phase.challenges.map((challenge, i) => (
                              <li key={i}>• {challenge}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Triggers */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-orange-500" />
            Your Smoking Triggers
          </CardTitle>
          <CardDescription>Be aware of these situations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {plan.triggers.map((trigger, index) => (
              <div key={index} className="p-3 rounded-lg bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800/30">
                <p className="text-sm font-medium">{trigger}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Replacement Activities */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-yellow-500" />
            Replacement Activities
          </CardTitle>
          <CardDescription>Do these instead of smoking</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {plan.replacementActivities.map((activity, index) => (
              <div key={index} className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800/30">
                <p className="text-sm font-medium">{activity}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}