import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/useToast';
import { getSettings, updateSettings } from '@/api/settings';
import { Bell, Palette, Lock, Smartphone } from 'lucide-react';

interface SettingsData {
  messageFrequency: string;
  preferredTime: string;
  avatarVisible: boolean;
  healthDataSharing: boolean;
  communicationStyle: string;
  language: string;
  notifications: boolean;
}

export function Settings() {
  const { toast } = useToast();
  const [settings, setSettings] = useState<SettingsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        const data = await getSettings();
        setSettings(data);
      } catch (error) {
        console.error('Error loading settings:', error);
        toast({
          title: 'Error',
          description: 'Failed to load settings',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, [toast]);

  const handleSave = async () => {
    if (!settings) return;
    try {
      setSaving(true);
      await updateSettings(settings);
      toast({
        title: 'Success',
        description: 'Settings updated successfully',
      });
    } catch (error) {
      console.error('Error saving settings:', error);
      toast({
        title: 'Error',
        description: 'Failed to save settings',
        variant: 'destructive',
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!settings) return null;

  return (
    <div className="space-y-8 pb-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Customize your experience</p>
      </div>

      {/* Notifications */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label className="text-base font-semibold">Message Frequency</Label>
            <RadioGroup
              value={settings.messageFrequency}
              onValueChange={(value) => setSettings({ ...settings, messageFrequency: value })}
            >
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

          <div className="flex items-center justify-between">
            <Label htmlFor="notifications" className="font-normal">Enable notifications</Label>
            <Switch
              id="notifications"
              checked={settings.notifications}
              onCheckedChange={(checked) => setSettings({ ...settings, notifications: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <Label htmlFor="avatar" className="font-normal">Show avatar in messages</Label>
            <Switch
              id="avatar"
              checked={settings.avatarVisible}
              onCheckedChange={(checked) => setSettings({ ...settings, avatarVisible: checked })}
            />
          </div>

          <div className="space-y-3">
            <Label className="text-base font-semibold">Communication Style</Label>
            <RadioGroup
              value={settings.communicationStyle}
              onValueChange={(value) => setSettings({ ...settings, communicationStyle: value })}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="formal" id="formal" />
                <Label htmlFor="formal" className="font-normal cursor-pointer">Formal</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="casual" id="casual" />
                <Label htmlFor="casual" className="font-normal cursor-pointer">Casual</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="humorous" id="humorous" />
                <Label htmlFor="humorous" className="font-normal cursor-pointer">Humorous</Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
      </Card>

      {/* Privacy */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5" />
            Privacy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="health" className="font-normal">Share health data with AI</Label>
              <p className="text-sm text-muted-foreground mt-1">Helps provide better personalized support</p>
            </div>
            <Switch
              id="health"
              checked={settings.healthDataSharing}
              onCheckedChange={(checked) => setSettings({ ...settings, healthDataSharing: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Language */}
      <Card className="backdrop-blur-sm bg-card/95 border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            Language
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <RadioGroup
            value={settings.language}
            onValueChange={(value) => setSettings({ ...settings, language: value })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="en" id="en" />
              <Label htmlFor="en" className="font-normal cursor-pointer">English</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="es" id="es" />
              <Label htmlFor="es" className="font-normal cursor-pointer">Spanish</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="fr" id="fr" />
              <Label htmlFor="fr" className="font-normal cursor-pointer">French</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Save Button */}
      <Button
        onClick={handleSave}
        disabled={saving}
        className="w-full h-12 text-base bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
      >
        {saving ? 'Saving...' : 'Save Settings'}
      </Button>
    </div>
  );
}