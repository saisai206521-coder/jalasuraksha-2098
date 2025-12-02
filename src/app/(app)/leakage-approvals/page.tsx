'use client';

import React, { useState } from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { VerificationList } from '@/components/dashboard/verification-list';
import { leakageReports as initialReports, type Task } from '@/lib/placeholder-data';
import { useFirebase } from '@/firebase';


export default function VerificationPage() {
    const [tasks, setTasks] = useState<Task[]>(initialReports);

    // This page now only needs to display the list. The detail page will handle updates.
    
    // For the engineer/GP Head, we show tasks that need verification or have been sent for rework.
    const tasksForVerification = tasks.filter(r => r.status === 'Resolved' || r.status === 'Rework');

    return (
        <div className="space-y-6">
             <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Work Verification Dashboard</CardTitle>
                        <CardDescription>Review and verify completed tasks submitted by operators.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <VerificationList tasks={tasksForVerification} />
                </CardContent>
            </Card>
        </div>
    );
}
