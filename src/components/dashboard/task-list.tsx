
'use client';

import React from 'react';
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';
import { Clock, CheckCircle, Play, User, MapPin, MessageSquare, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Separator } from '../ui/separator';
import { useToast } from '@/hooks/use-toast';
import type { PublicIssue as PublicIssueType } from '@/lib/placeholder-data';

// Re-exporting the type for other components to use
export type PublicIssue = PublicIssueType;

const statusConfig = {
    'Pending Review': { variant: 'default', icon: Clock, label: 'Pending Review' },
    'Assigned': { variant: 'secondary', icon: User, label: 'Assigned' },
    'In-Progress': { variant: 'default', icon: Play, label: 'In Progress' },
    'Resolved': { variant: 'secondary', icon: CheckCircle, label: 'Resolved' },
    'Rejected': { variant: 'destructive', icon: AlertCircle, label: 'Rejected' },
    'Approved': { variant: 'secondary', icon: CheckCircle, label: 'Approved' },
} as const;

function TaskCard({ task, onUpdateTask }: { task: PublicIssue; onUpdateTask: (task: PublicIssue) => void; }) {
    const config = statusConfig[task.status];
    const { toast } = useToast();

    const handleVerify = () => {
        onUpdateTask({ ...task, status: 'Resolved' }); // In a real scenario this might be 'Verified'
        toast({
            title: 'Task Marked as Resolved',
            description: `Issue "${task.title}" has been updated.`
        });
    }

    return (
        <Card className="overflow-hidden flex flex-col">
            <CardHeader className="p-4 bg-muted/50">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-base">{task.title}</CardTitle>
                        <CardDescription>Reported {formatDistanceToNow(new Date(task.submittedAt), { addSuffix: true })}</CardDescription>
                    </div>
                    <Badge variant={config.variant} className="flex items-center gap-1.5 whitespace-nowrap">
                        <config.icon className="h-3.5 w-3.5" />
                        {config.label}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="p-4 space-y-3 flex-1">
                <div className="text-sm space-y-2">
                    <p className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0"/><span><span className="font-semibold">Location:</span> {task.manualLocation}</span></p>
                    <p className="flex items-start gap-2"><AlertCircle className="h-4 w-4 mt-0.5 shrink-0" /><span><span className="font-semibold">Category:</span> {task.category}</span></p>
                    <p className="flex items-start gap-2"><MessageSquare className="h-4 w-4 mt-0.5 shrink-0" /><span><span className="font-semibold">Description:</span> {task.description}</span></p>
                </div>
            </CardContent>
            <CardFooter className="p-0 flex flex-col items-stretch">
                <Separator />
                <div className="p-2 bg-blue-500/10 flex gap-2 justify-end items-center">
                    <Button size="sm" variant="outline" onClick={handleVerify}>Verify & Resolve</Button>
                </div>
            </CardFooter>
        </Card>
    );
}

export function TaskList({ tasks, onUpdateTask }: { tasks: PublicIssue[]; onUpdateTask: (task: PublicIssue) => void; }) {
    if (tasks.length === 0) {
        return (
            <div className="h-48 flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
                <CheckCircle className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-sm font-medium text-muted-foreground">No tasks are currently assigned to you.</p>
                <p className="text-xs text-muted-foreground">New citizen complaints will appear here once assigned.</p>
            </div>
        );
    }
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map((task) => <TaskCard key={task.id} task={task} onUpdateTask={onUpdateTask} />)}
        </div>
    )
}
