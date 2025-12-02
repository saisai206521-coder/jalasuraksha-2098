'use client';

import React, { useState } from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { format, formatDistanceToNow } from 'date-fns';
import { Clock, CheckCircle, XCircle, Play, AlertTriangle, MessageSquare, Repeat, Check, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';

export interface Task {
  id: string;
  operatorId: string;
  operatorName: string;
  location: {
    latitude: number;
    longitude: number;
  };
  manualLocationDescription: string;
  leakType: 'Minor' | 'Major' | 'Burst';
  description: string;
  mediaUrls: string[];
  status: 'Pending Approval' | 'Approved' | 'Rejected' | 'In Progress' | 'Resolved' | 'Closed' | 'Rework';
  reportedAt: string;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  repairStartedAt?: string;
  repairEndedAt?: string;
}

const statusConfig = {
    'Pending Approval': { variant: 'default', icon: Clock, label: 'Pending Approval' },
    'Approved': { variant: 'secondary', icon: CheckCircle, label: 'Approved' },
    'Rejected': { variant: 'destructive', icon: XCircle, label: 'Rejected' },
    'In Progress': { variant: 'default', icon: Play, label: 'Repair In Progress' },
    'Resolved': { variant: 'secondary', icon: Check, label: 'Resolved - Pending Verification' },
    'Closed': { variant: 'outline', icon: CheckCircle, label: 'Closed' },
    'Rework': { variant: 'destructive', icon: Repeat, label: 'Rework Required' },
} as const;


function Timer({ startTime }: { startTime: string }) {
    const [duration, setDuration] = React.useState('');

    React.useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            const start = new Date(startTime);
            const diffSeconds = Math.floor((now.getTime() - start.getTime()) / 1000);
            const h = Math.floor(diffSeconds / 3600).toString().padStart(2, '0');
            const m = Math.floor((diffSeconds % 3600) / 60).toString().padStart(2, '0');
            const s = Math.floor(diffSeconds % 60).toString().padStart(2, '0');
            setDuration(`${h}:${m}:${s}`);
        }, 1000);
        return () => clearInterval(interval);
    }, [startTime]);

    return <p className="text-sm font-mono text-primary">{duration}</p>;
}


const TaskCard = ({ task, onUpdateTask }: { task: Task; onUpdateTask: (task: Task) => void; }) => {
    const [rejectionReason, setRejectionReason] = React.useState('');
    const config = statusConfig[task.status];
    const isDelayed = task.status === 'Pending Approval' && (new Date().getTime() - new Date(task.reportedAt).getTime()) > 30 * 60 * 1000;
    
    // Operator Actions
    const handleStartTask = () => {
        onUpdateTask({ ...task, status: 'In Progress', repairStartedAt: new Date().toISOString() });
    }
    const handleEndTask = () => {
        onUpdateTask({ ...task, status: 'Resolved', repairEndedAt: new Date().toISOString() });
    }

    return (
        <Card className={cn("overflow-hidden flex flex-col", isDelayed && "border-yellow-500")}>
            <CardHeader className="p-4 bg-muted/50">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-base">{task.manualLocationDescription}</CardTitle>
                        <CardDescription>Reported {formatDistanceToNow(new Date(task.reportedAt), { addSuffix: true })}</CardDescription>
                    </div>
                    <Badge variant={config.variant} className="flex items-center gap-1.5 whitespace-nowrap">
                        <config.icon className="h-3.5 w-3.5" />
                        {isDelayed ? 'Delayed Approval' : config.label}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="p-4 space-y-3 flex-1">
                <div className="text-sm space-y-1">
                    <p><span className="font-semibold">Type:</span> {task.leakType}</p>
                    <p><span className="font-semibold">Description:</span> {task.description}</p>
                    {task.status === 'Rejected' && <p className="text-destructive"><span className="font-semibold">Reason:</span> {task.rejectionReason}</p>}
                </div>
                 {task.status === 'In Progress' && task.repairStartedAt && (
                    <div className="bg-primary/10 p-2 rounded-md text-center">
                        <p className="text-xs font-semibold text-primary">REPAIR IN PROGRESS</p>
                        <Timer startTime={task.repairStartedAt} />
                    </div>
                )}
            </CardContent>
            <CardFooter className="p-0 flex flex-col items-stretch">
                <Separator />
                <div className="p-4 bg-blue-500/10 flex flex-col sm:flex-row gap-2 justify-between items-center">
                    <p className="text-xs font-semibold text-blue-700 flex items-center gap-1"><Wrench className="h-3 w-3"/> OPERATOR ACTIONS</p>
                    {task.status === 'Approved' && (
                        <Button size="sm" onClick={handleStartTask}>Start Task</Button>
                    )}
                    {task.status === 'Rework' && (
                        <Button size="sm" onClick={handleStartTask}>Restart Task</Button>
                    )}
                     {task.status === 'In Progress' && (
                        <Button size="sm" variant="destructive" onClick={handleEndTask}>End Task</Button>
                    )}
                    {
                        !['Approved', 'Rework', 'In Progress'].includes(task.status) && (
                            <p className="text-xs text-muted-foreground">No actions available.</p>
                        )
                    }
                </div>
            </CardFooter>
        </Card>
    );
}

export function TaskList({ tasks, onUpdateTask }: { tasks: Task[]; onUpdateTask: (task: Task) => void; }) {
    if (tasks.length === 0) {
        return (
            <div className="h-48 flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-sm font-medium text-muted-foreground">No tasks or issues reported.</p>
                <p className="text-xs text-muted-foreground">Click "Report New Issue" to get started.</p>
            </div>
        );
    }
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map((task) => <TaskCard key={task.id} task={task} onUpdateTask={onUpdateTask} />)}
        </div>
    )
}
