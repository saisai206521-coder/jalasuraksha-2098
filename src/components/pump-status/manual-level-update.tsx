
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Hand, Bot } from 'lucide-react';
import { useWaterLevel } from '@/hooks/use-water-level';
import { cn } from '@/lib/utils';
import { Progress } from '../ui/progress';

interface ManualLevelUpdateProps {
  isEnabled: boolean;
  onUpdate: () => void;
}

export function ManualLevelUpdate({ isEnabled, onUpdate }: ManualLevelUpdateProps) {
  const { level: currentLevel, updateLevel, isUpdating } = useWaterLevel('TNK-01'); // Target the Main OHT

  const handleUpdate = (level: number) => {
    updateLevel(level);
    onUpdate(); // Notify parent that an update has been made
  };

  const levels = [
    { label: 'Empty', value: 0 },
    { label: '50%', value: 50 },
    { label: '75%', value: 75 },
    { label: '85%', value: 85 },
    { label: 'Full', value: 100 },
  ];

  return (
    <Card className={cn("transition-opacity", !isEnabled && "opacity-50 pointer-events-none")}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Hand className="h-5 w-5 text-primary" />
          Confirm or Override Level
        </CardTitle>
        <CardDescription>
            {isEnabled ? 'The AI predicted the level below. Accept it or select a manual override.' : 'This will be enabled after a pump session ends.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Bot />
                <span>AI Prediction</span>
            </div>
            <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">Predicted Level</span>
                <span className="text-sm font-bold">{currentLevel.toFixed(0)}%</span>
            </div>
            <Progress value={currentLevel} aria-label={`AI predicted water level at ${currentLevel}%`}/>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 pt-2">
            {levels.map(({ label, value }) => (
            <Button
                key={value}
                variant="outline"
                onClick={() => handleUpdate(value)}
                disabled={isUpdating || !isEnabled}
                title={`Manually set level to ${value}%`}
            >
                {label}
            </Button>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
