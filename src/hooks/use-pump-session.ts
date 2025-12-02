
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useFirebase } from '@/firebase';
import { collection, addDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from './use-toast';
import { useLastActivePumpLog, OperatorProfile, PumpLog } from './use-pump-data';
import { predictWaterLevel } from '@/ai/flows/predict-water-level';
import { useWaterLevel } from './use-water-level';

interface ActiveSession {
  status: 'ON' | 'OFF';
  logId: string | null;
  lastOnTime: string | null;
}

const PUMP_SESSION_KEY = 'jalsaathi_pump_session';
export const FAKE_PUMP_LOGS_KEY = 'jalsaathi_fake_pump_logs';


export function usePumpSession(operatorId: string | null | undefined, operatorProfile: OperatorProfile | null) {
  const { firestore } = useFirebase();
  const { toast } = useToast();
  const { level: currentWaterLevel, updateLevel } = useWaterLevel('TNK-01');

  const [activeSession, setActiveSession] = useState<ActiveSession>({ status: 'OFF', logId: null, lastOnTime: null });
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isManualUpdateEnabled, setManualUpdateEnabled] = useState(false);

  // This hook is no longer strictly needed for fake mode, but we keep it to not break dependencies.
  // In a real scenario, it finds the last *unfinished* log from Firestore on initial load
  const { data: lastActiveLog, isLoading: isLoadingLastLog } = useLastActivePumpLog(operatorId);

  // 1. Initialize session from localStorage
  useEffect(() => {
    // Check localStorage first
    const savedSessionRaw = localStorage.getItem(PUMP_SESSION_KEY);
    if (savedSessionRaw) {
        try {
            const savedSession = JSON.parse(savedSessionRaw);
            if (savedSession.logId && savedSession.lastOnTime) {
                setActiveSession({ status: 'ON', ...savedSession });
                setIsLoading(false);
                return;
            }
        } catch (e) {
            localStorage.removeItem(PUMP_SESSION_KEY);
        }
    }
    setIsLoading(false);
  }, []);

  // 2. Timer for elapsed time
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (activeSession.status === 'ON' && activeSession.lastOnTime) {
      interval = setInterval(() => {
        const now = new Date();
        const onTime = new Date(activeSession.lastOnTime!);
        setElapsedSeconds(Math.floor((now.getTime() - onTime.getTime()) / 1000));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activeSession]);

  // 3. PUMP ON action (FAKE)
  const startPump = useCallback(async () => {
    if (!operatorProfile) {
      toast({ variant: 'destructive', title: 'Cannot start pump', description: 'Operator configuration is not available.' });
      return;
    }
    
    setIsLoading(true);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));

    const onTime = new Date();
    const fakeLogId = `fake-log-${onTime.getTime()}`;

    const newSession = {
      status: 'ON' as const,
      logId: fakeLogId,
      lastOnTime: onTime.toISOString(),
    };
    
    localStorage.setItem(PUMP_SESSION_KEY, JSON.stringify({ logId: newSession.logId, lastOnTime: newSession.lastOnTime }));
    setActiveSession(newSession);
    setElapsedSeconds(0);
    setManualUpdateEnabled(false); // Disable manual update when pump starts

    toast({ title: 'Pump ON (Simulated)', description: 'A new pump session has started.' });
    
    setIsLoading(false);
  }, [operatorProfile, toast]);

  // 4. PUMP OFF action (FAKE)
  const stopPump = useCallback(async () => {
    if (!activeSession.logId || !activeSession.lastOnTime || !operatorProfile) {
      toast({ variant: 'destructive', title: 'Cannot stop pump', description: 'No active session or profile found.' });
      return;
    }
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300));

    const onTime = new Date(activeSession.lastOnTime);
    const offTime = new Date();
    const durationSeconds = (offTime.getTime() - onTime.getTime()) / 1000;
    
    // --- ML Prediction Step ---
    let waterAddedLiters = 0;
    try {
        toast({ title: 'AI Prediction Running', description: 'Estimating new water level...' });
        const prediction = await predictWaterLevel({
            currentLevelPercentage: currentWaterLevel,
            pumpRuntimeSeconds: durationSeconds,
            pumpDischargeRateLPM: operatorProfile.dischargeRate,
            tankBaseAreaSqM: operatorProfile.tankBaseArea,
            tankHeightM: operatorProfile.tankHeight,
        });

        // Use the AI's prediction to update the water level
        updateLevel(prediction.predictedLevelPercentage, false); // false = don't show separate toast
        waterAddedLiters = prediction.waterAddedLiters;
        
        const timeToFill = prediction.timeToFillMinutes ? `${Math.round(prediction.timeToFillMinutes)} mins to full` : 'Tank is full';
        toast({
            title: 'AI Prediction Complete',
            description: `New level is ${prediction.predictedLevelPercentage}%. (${timeToFill})`,
        });

    } catch (e) {
        console.error("AI Prediction failed:", e);
        toast({
            variant: 'destructive',
            title: 'AI Prediction Failed',
            description: 'Could not predict water level. Manual update is required.',
        });
        // Fallback calculation if AI fails
        waterAddedLiters = (durationSeconds / 60) * operatorProfile.dischargeRate;
    }
    // --- End ML Prediction ---
    
    const durationHours = durationSeconds / 3600;
    const energyUsedKWh = operatorProfile.motorHP * 0.746 * durationHours;

    const newLog: PumpLog = {
        id: activeSession.logId,
        onTime: onTime.toISOString(),
        offTime: offTime.toISOString(),
        durationHours,
        waterProducedLiters: waterAddedLiters, // Use value from prediction
        energyUsedKWh,
        operatorId: operatorProfile.uid
    };

    try {
        const existingLogsRaw = localStorage.getItem(FAKE_PUMP_LOGS_KEY);
        const existingLogs = existingLogsRaw ? JSON.parse(existingLogsRaw) : [];
        const updatedLogs = [newLog, ...existingLogs];
        localStorage.setItem(FAKE_PUMP_LOGS_KEY, JSON.stringify(updatedLogs));

        // Manually trigger a storage event to notify other hooks/tabs
        window.dispatchEvent(new StorageEvent('storage', {
            key: FAKE_PUMP_LOGS_KEY,
            newValue: JSON.stringify(updatedLogs)
        }));

    } catch (e) {
        console.error("Failed to save fake log to local storage", e);
    }
    
    localStorage.removeItem(PUMP_SESSION_KEY);
    setActiveSession({ status: 'OFF', logId: null, lastOnTime: null });
    setElapsedSeconds(0);
    setManualUpdateEnabled(true); // Enable manual update after pump stops

    
    setIsLoading(false);
  }, [activeSession, operatorProfile, toast, currentWaterLevel, updateLevel]);

  return { 
    activeSession, 
    startPump, 
    stopPump, 
    elapsedSeconds, 
    isReady: !isLoading,
    isLoading,
    isManualUpdateEnabled,
    setManualUpdateEnabled,
  };
}
