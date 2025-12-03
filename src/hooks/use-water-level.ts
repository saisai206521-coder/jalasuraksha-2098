
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useToast } from './use-toast';
import { formatDistanceToNow } from 'date-fns';
import { useFirebase, useMemoFirebase } from '@/firebase';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';

const WATER_LEVEL_COLLECTION = 'waterLevels';

interface WaterLevelState {
  level: number;
  timestamp: string;
}

export function useWaterLevel(tankId: string, defaultLevel = 50) {
  const { toast } = useToast();
  const { firestore } = useFirebase();
  
  const [level, setLevel] = useState<number>(defaultLevel);
  const [lastUpdated, setLastUpdated] = useState<string>('Never');
  const [isUpdating, setIsUpdating] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  const docRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, WATER_LEVEL_COLLECTION, tankId);
  }, [firestore, tankId]);

  // Initialize and subscribe to real-time updates from Firestore
  useEffect(() => {
    if (!docRef) {
      setIsInitialized(true);
      return;
    };

    const unsubscribe = onSnapshot(docRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data() as WaterLevelState;
        setLevel(data.level);
        setLastUpdated(formatDistanceToNow(new Date(data.timestamp), { addSuffix: true }));
      } else {
        // If doc doesn't exist, initialize it with the default level
        setDoc(docRef, { level: defaultLevel, timestamp: new Date().toISOString() });
        setLevel(defaultLevel);
      }
      setIsInitialized(true);
    }, (error) => {
      console.error(`Error fetching water level for ${tankId}:`, error);
      setIsInitialized(true);
    });

    return () => unsubscribe();
  }, [docRef, tankId, defaultLevel]);

  // Function to update the level in Firestore
  const updateLevel = useCallback(async (newLevel: number, showToast = true) => {
    if (!docRef) {
        toast({ variant: 'destructive', title: 'Update Failed', description: 'Database not available.' });
        return;
    }
    setIsUpdating(true);
    try {
      const newState: WaterLevelState = {
        level: newLevel,
        timestamp: new Date().toISOString(),
      };
      await setDoc(docRef, newState, { merge: true });
      
      if (showToast) {
        toast({
          title: 'Water Level Updated',
          description: `Main OHT level set to ${newLevel}%.`,
        });
      }
    } catch (error: any) {
      console.error(`Failed to save water level for ${tankId}:`, error);
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: error.message || 'Could not save the new water level.',
      });
    } finally {
      // Simulate a short delay to give user feedback
      setTimeout(() => setIsUpdating(false), 300);
    }
  }, [docRef, tankId, toast]);

  return { level, lastUpdated, updateLevel, isUpdating, isLoading: !isInitialized };
}
