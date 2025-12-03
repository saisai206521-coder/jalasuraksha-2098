
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useFirebase } from '@/firebase';
import { collection, addDoc, doc, updateDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { useToast } from './use-toast';
import { useLastActivePumpLog, OperatorProfile, PumpLog } from './use-pump-data';
import { predictWaterLevel } from '@/ai/flows/predict-water-level';
import { useWaterLevel } from './use-water-level';

interface ActiveSession {
  status: 'ON' | 'OFF';
  logId: string | null;
  lastOnTime: string | null;
}

export function usePumpSession(operatorId: string | null | undefined, operatorProfile: OperatorProfile | null) {
  const { firestore } = useFirebase();
  const { toast } = useToast();
  const { level: currentWaterLevel, updateLevel } = useWaterLevel('TNK-01');

  const [activeSession, setActiveSession] = useState<ActiveSession>({ status: 'OFF', logId: null, lastOnTime: null });
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isManualUpdateEnabled, setManualUpdateEnabled] = useState(false);

  const { data: lastActiveLog, isLoading: isLoadingLastLog } = useLastActivePumpLog(operatorId);

  // 1. Initialize session from Firestore
  useEffect(() => {
    if (!isLoadingLastLog) {
      if (lastActiveLog && !lastActiveLog.offTime) {
        setActiveSession({
          status: 'ON',
          logId: lastActiveLog.id,
          lastOnTime: lastActiveLog.onTime,
        });
      } else {
        setActiveSession({ status: 'OFF', logId: null, lastOnTime: null });
      }
      setIsLoading(false);
    }
  }, [lastActiveLog, isLoadingLastLog]);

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

  // 3. PUMP ON action
  const startPump = useCallback(async () => {
    if (!firestore || !operatorId || !operatorProfile) {
      toast({ variant: 'destructive', title: 'Cannot start pump', description: 'User or configuration is not available.' });
      return;
    }
    
    setIsLoading(true);

    try {
      const logsRef = collection(firestore, `pumpLogs/${operatorId}/logs`);
      const newLogRef = await addDoc(logsRef, {
        onTime: serverTimestamp(),
        operatorId: operatorId,
      });

      const newOnTime = new Date().toISOString();
      setActiveSession({
        status: 'ON',
        logId: newLogRef.id,
        lastOnTime: newOnTime,
      });

      setElapsedSeconds(0);
      setManualUpdateEnabled(false);

      toast({ title: 'Pump ON', description: 'A new pump session has started.' });

    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error starting pump', description: error.message });
    } finally {
      setIsLoading(false);
    }
  }, [firestore, operatorId, operatorProfile, toast]);

  // 4. PUMP OFF action
  const stopPump = useCallback(async () => {
    if (!firestore || !operatorId || !activeSession.logId || !activeSession.lastOnTime || !operatorProfile) {
      toast({ variant: 'destructive', title: 'Cannot stop pump', description: 'No active session or profile found.' });
      return;
    }
    setIsLoading(true);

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

        // Use the AI's prediction to update the water level in Firestore
        await updateLevel(prediction.predictedLevelPercentage, false);
        waterAddedLiters = prediction.waterAddedLiters;
        
        const timeToFill = prediction.timeToFillMinutes ? `${Math.round(prediction.timeToFillMinutes)} mins to full` : 'Tank is full';
        toast({
            title: 'AI Prediction Complete',
            description: `New level is ${prediction.predictedLevelPercentage}%. (${timeToFill})`,
        });

    } catch (e: any) {
        console.error("AI Prediction failed:", e);
        toast({
            variant: 'destructive',
            title: 'AI Prediction Failed',
            description: e.message || 'Could not predict water level. Manual update is required.',
        });
        waterAddedLiters = (durationSeconds / 60) * operatorProfile.dischargeRate;
    }
    // --- End ML Prediction ---
    
    const durationHours = durationSeconds / 3600;
    const energyUsedKWh = operatorProfile.motorHP * 0.746 * durationHours;

    const logRef = doc(firestore, `pumpLogs/${operatorId}/logs`, activeSession.logId);

    try {
        await updateDoc(logRef, {
            offTime: offTime.toISOString(),
            durationHours,
            waterProducedLiters: waterAddedLiters,
            energyUsedKWh,
        });

        setActiveSession({ status: 'OFF', logId: null, lastOnTime: null });
        setElapsedSeconds(0);
        setManualUpdateEnabled(true);
        toast({ title: 'Pump OFF', description: `Session of ${Math.round(durationSeconds / 60)} minutes logged successfully.` });

    } catch (error: any) {
        toast({ variant: 'destructive', title: 'Error stopping pump', description: error.message });
    } finally {
        setIsLoading(false);
    }
  }, [firestore, operatorId, activeSession, operatorProfile, toast, currentWaterLevel, updateLevel]);

  return { 
    activeSession, 
    startPump, 
    stopPump, 
    elapsedSeconds, 
    isReady: !isLoading,
    isLoading: isLoading || isLoadingLastLog,
    isManualUpdateEnabled,
    setManualUpdateEnabled,
  };
}
