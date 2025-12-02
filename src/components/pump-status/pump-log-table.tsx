
'use client';

import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { WithId } from '@/firebase/firestore';
import type { PumpLog } from '@/hooks/use-pump-data';
import { format, formatDistanceStrict } from 'date-fns';

interface PumpLogTableProps {
    logs: WithId<PumpLog>[];
}

export function PumpLogTable({ logs }: PumpLogTableProps) {

    const formatDuration = (start: string, end: string) => {
        return formatDistanceStrict(new Date(end), new Date(start));
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>On Time</TableHead>
                    <TableHead>Off Time</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Water (L)</TableHead>
                    <TableHead>Energy (kWh)</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {logs.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={6} className="text-center text-muted-foreground">No completed logs yet.</TableCell>
                    </TableRow>
                )}
                {logs.map(log => (
                    <TableRow key={log.id}>
                        <TableCell>{log.onTime ? format(new Date(log.onTime), 'MMM d, yyyy') : 'N/A'}</TableCell>
                        <TableCell>{log.onTime ? format(new Date(log.onTime), 'p') : 'N/A'}</TableCell>
                        <TableCell>{log.offTime ? format(new Date(log.offTime), 'p') : 'N/A'}</TableCell>
                        <TableCell>{log.onTime && log.offTime ? formatDuration(log.onTime, log.offTime) : 'N/A'}</TableCell>
                        <TableCell>{log.waterProducedLiters?.toFixed(0) ?? 'N/A'}</TableCell>
                        <TableCell>{log.energyUsedKWh?.toFixed(3) ?? 'N/A'}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
