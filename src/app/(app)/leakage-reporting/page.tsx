'use client';

import React, { useState } from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { TaskList, Task } from '@/components/dashboard/task-list';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { LeakageReportForm } from '@/components/dashboard/leakage-report-form';
import { leakageReports as initialReports } from '@/lib/placeholder-data';
import { useFirebase } from '@/firebase';


export default function OperatorTasksPage() {
    const [tasks, setTasks] = useState<Task[]>(initialReports);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const { user } = useFirebase();

    const handleAddTask = (newTaskData: Omit<Task, 'id' | 'reportedAt' | 'operatorId' | 'operatorName' | 'status'>) => {
        const newTask: Task = {
            id: `TASK-${Date.now()}`,
            ...newTaskData,
            operatorId: user?.uid || 'OP-01',
            operatorName: user?.displayName || 'Ram Singh',
            status: 'Pending Approval',
            reportedAt: new Date().toISOString(),
        };
        setTasks(prev => [newTask, ...prev]);
        setIsFormOpen(false);
    };

    const handleUpdateTask = (updatedTask: Task) => {
        setTasks(prev => prev.map(r => r.id === updatedTask.id ? updatedTask : r));
    }

    return (
        <div className="space-y-6">
             <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>My Assigned Tasks</CardTitle>
                        <CardDescription>View and manage all tasks assigned to you.</CardDescription>
                    </div>
                    <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4" /> Report New Issue
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Report a New Leak</DialogTitle>
                                <DialogDescription>
                                    Fill in the details below. Location will be captured automatically.
                                </DialogDescription>
                            </DialogHeader>
                            <LeakageReportForm onSubmit={handleAddTask} />
                        </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent>
                    <TaskList tasks={tasks} onUpdateTask={handleUpdateTask} />
                </CardContent>
            </Card>
        </div>
    );
}
