import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { useForm } from 'react-hook-form';
import { useToast } from '@/hooks/useToast';
import { submitOnboarding } from '@/api/onboarding';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface OnboardingData {
  cigarettesPerDay: number;
  yearsSmoking: number;
  quitDate: string;
  motivationLevel: number;
  healthConditions: string;
  communicationFrequency: string;
  avatarStyle: string;
}

export function Onboarding() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<OnboardingData>>({});
  const { register, handleSubmit, formState: { errors } } = useForm();

  const totalSteps = 6;

  const handleComplete = async () => {
    try {
      setLoading(true);
      await submitOnboarding(formData as OnboardingData);
      toast({
        title: 'Success!',
        description: 'Your quit plan has been created. Let\'s get started!',
      });
      navigate('/');
    } catch (error) {
      console.error('Onboarding error:', error);
      toast({
        title: 'Error',
        description: 'Failed to complete onboarding. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async (data: Record<string, unknown>) => {
    setFormData({ ...formData, ...data });
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      await handleComplete();
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <form onSubmit={handleSubmit((data) => handleNext(data))} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="cigarettes" className="text-base font-semibold">
                How many cigarettes do you smoke per day?
              </Label>
              <Input
                id="cigarettes"
                type="number"
                placeholder="e.g., 20"
                {...register('cigarettesPerDay', { required: 'This field is required' })}
                className="text-lg"
              />
              {errors.cigarettesPerDay && (
                <p className="text-sm text-destructive">{errors.cigarettesPerDay.message as string}</p>
              )}
            </div>
            <Button type="submit" className="w-full">
              Next <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        );

      case 2:
        return (
          <form onSubmit={handleSubmit((data) => handleNext(data))} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="years" className="text-base font-semibold">
                How many years have you been smoking?
              </Label>
              <Input
                id="years"
                type="number"
                placeholder="e.g., 10"
                {...register('yearsSmoking', { required: 'This field is required' })}
                className="text-lg"
              />
              {errors.yearsSmoking && (
                <p className="text-sm text-destructive">{errors.yearsSmoking.message as string}</p>
              )}
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                <ChevronLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button type="submit" className="flex-1">
                Next <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        );

      case 3:
        return (
          <form onSubmit={handleSubmit((data) => handleNext(data))} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="quitDate" className="text-base font-semibold">
                When do you want to quit?
              </Label>
              <RadioGroup value={formData.quitDate || 'immediate'} onValueChange={(value) => setFormData({ ...formData, quitDate: value })}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="immediate" id="immediate" />
                  <Label htmlFor="immediate" className="font-normal cursor-pointer">Immediately (Today)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="week" id="week" />
                  <Label htmlFor="week" className="font-normal cursor-pointer">Within a week</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="month" id="month" />
                  <Label htmlFor="month" className="font-normal cursor-pointer">Within a month</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                <ChevronLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button type="submit" className="flex-1">
                Next <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        );

      case 4:
        return (
          <form onSubmit={handleSubmit((data) => handleNext(data))} className="space-y-6">
            <div className="space-y-4">
              <Label className="text-base font-semibold">
                What's your motivation level? (1-10)
              </Label>
              <div className="space-y-4">
                <Slider
                  value={[formData.motivationLevel || 5]}
                  onValueChange={(value) => setFormData({ ...formData, motivationLevel: value[0] })}
                  min={1}
                  max={10}
                  step={1}
                  className="w-full"
                />
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">{formData.motivationLevel || 5}</p>
                  <p className="text-sm text-muted-foreground">
                    {formData.motivationLevel! >= 8 ? 'Highly motivated!' : formData.motivationLevel! >= 5 ? 'Moderately motivated' : 'Building motivation'}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                <ChevronLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button type="submit" className="flex-1">
                Next <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        );

      case 5:
        return (
          <form onSubmit={handleSubmit((data) => handleNext(data))} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="health" className="text-base font-semibold">
                Any health conditions or medications? (Optional)
              </Label>
              <Input
                id="health"
                placeholder="e.g., Asthma, Blood pressure medication"
                {...register('healthConditions')}
                className="text-lg"
              />
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                <ChevronLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button type="submit" className="flex-1">
                Next <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        );

      case 6:
        return (
          <form onSubmit={handleSubmit((data) => handleNext(data))} className="space-y-6">
            <div className="space-y-4">
              <Label className="text-base font-semibold">
                How often would you like support messages?
              </Label>
              <RadioGroup value={formData.communicationFrequency || 'daily'} onValueChange={(value) => setFormData({ ...formData, communicationFrequency: value })}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="daily" id="daily" />
                  <Label htmlFor="daily" className="font-normal cursor-pointer">Daily</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="multiple" id="multiple" />
                  <Label htmlFor="multiple" className="font-normal cursor-pointer">Multiple times a day</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="asneeded" id="asneeded" />
                  <Label htmlFor="asneeded" className="font-normal cursor-pointer">As needed</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                <ChevronLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button type="submit" disabled={loading} className="flex-1">
                {loading ? 'Creating Plan...' : 'Complete Setup'}
              </Button>
            </div>
          </form>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle>Let's Get Started</CardTitle>
          <CardDescription>
            Step {step} of {totalSteps}
          </CardDescription>
          <div className="mt-4 h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-primary/60 transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </CardHeader>
        <CardContent>
          {renderStep()}
        </CardContent>
      </Card>
    </div>
  );
}