import { useState, useEffect } from 'react';

interface AvatarDisplayProps {
  stage: string;
}

export default function AvatarDisplay({ stage }: AvatarDisplayProps) {
  const [emoji, setEmoji] = useState('😴');

  useEffect(() => {
    const emojiMap: { [key: string]: string } = {
      'awakening': '😴',
      'growing-stronger': '💪',
      'gaining-momentum': '🚀',
      'transformed': '✨',
      'thriving': '🌟',
      'legendary': '👑',
    };
    setEmoji(emojiMap[stage] || '😴');
  }, [stage]);

  const stageDescriptions: { [key: string]: string } = {
    'awakening': 'Awakening',
    'growing-stronger': 'Growing Stronger',
    'gaining-momentum': 'Gaining Momentum',
    'transformed': 'Transformed',
    'thriving': 'Thriving',
    'legendary': 'Legendary',
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div className="text-6xl animate-bounce">{emoji}</div>
      <p className="text-sm font-medium text-muted-foreground">
        {stageDescriptions[stage] || 'Your Journey'}
      </p>
    </div>
  );
}