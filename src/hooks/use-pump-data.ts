
'use client';

import { useFirebase, useMemoFirebase } from "@/firebase";
import { useDoc } from "@/firebase/firestore/use-doc";
import { useCollection, WithId } from "@/firebase/firestore/use-collection";
import { doc, collection, query, orderBy, limit } from "firebase/firestore";

// --- Type Definitions ---

export interface OperatorProfile {
    uid: string;
    name: string;
    dischargeRate: number; // Liters per Minute
    motorHP: number; // Horsepower
    pumpType: string;
    tankHeight: number; // in meters
    tankBaseArea: number; // in square meters
    distributionNetworkDetails?: string;
}

export interface PumpLog {
    id: string;
    onTime: string; // ISO string
    offTime?: string; // ISO string
    durationHours?: number;
    waterProducedLiters?: number;
    energyUsedKWh?: number;
    operatorId: string;
}

// --- Hooks ---

/**
 * Fetches the operator-specific pump profile from Firestore.
 * @param operatorId The UID of the operator.
 */
export const useOperatorProfile = (operatorId: string | undefined | null) => {
    const { firestore } = useFirebase();

    const memoizedDocRef = useMemoFirebase(() => {
        if (!firestore || !operatorId) return null;
        return doc(firestore, 'operatorProfiles', operatorId);
    }, [firestore, operatorId]);
    
    const { data, isLoading, error } = useDoc<OperatorProfile>(memoizedDocRef);

    return { data, isLoading, error };
}


/**
 * Fetches the pump logs for a specific operator from Firestore, ordered by most recent.
 * @param operatorId The UID of the operator.
 */
export const usePumpLogs = (operatorId: string | undefined | null) => {
    const { firestore } = useFirebase();

    const memoizedQuery = useMemoFirebase(() => {
        if (!firestore || !operatorId) return null;
        const logsRef = collection(firestore, `pumpLogs/${operatorId}/logs`);
        return query(logsRef, orderBy('onTime', 'desc'));
    }, [firestore, operatorId]);

    const { data, isLoading, error } = useCollection<PumpLog>(memoizedQuery);

    return { data, isLoading, error };
}


/**
 * Fetches the most recent incomplete pump log for a specific operator from Firestore.
 * This is used to find an active "ON" session when the app loads.
 * @param operatorId The UID of the operator.
 */
export const useLastActivePumpLog = (operatorId: string | undefined | null) => {
    const { firestore } = useFirebase();

     const memoizedQuery = useMemoFirebase(() => {
        if (!firestore || !operatorId) return null;
        const logsRef = collection(firestore, `pumpLogs/${operatorId}/logs`);
        // Fetches the most recent logs, and we'll find the one without an `offTime`.
        return query(logsRef, orderBy('onTime', 'desc'), limit(5));
    }, [firestore, operatorId]);

    const { data, isLoading, error } = useCollection<PumpLog>(memoizedQuery);

    // Find the first log in the recent batch that doesn't have an offTime.
    const activeLog = data?.find(log => !log.offTime);

    return { data: activeLog, isLoading, error };
}
