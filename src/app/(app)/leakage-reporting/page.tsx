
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
import { PlusCircle, ListTodo } from 'lucide-react';
import { TaskList, PublicIssue } from '@/components/dashboard/task-list';
import { publicIssuesData } from '@/lib/placeholder-data';
import { useFirebase } from '@/firebase';


export default function OperatorTasksPage() {
    const [tasks, setTasks] = useState<PublicIssue[]>(publicIssuesData.filter(t => t.status === 'Pending Review' || t.status === 'Assigned'));
    const { user } = useFirebase();


    const handleUpdateTask = (updatedTask: PublicIssue) => {
        setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    }

    return (
        <div className="space-y-6">
             <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            <ListTodo className="h-6 w-6 text-primary" />
                            My Assigned Tasks
                        </CardTitle>
                        <CardDescription>View and manage all citizen-reported issues assigned to you.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <TaskList tasks={tasks} onUpdateTask={handleUpdateTask} />
                </CardContent>
            </Card>
        </div>
    );
}
