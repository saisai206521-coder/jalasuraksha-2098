'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { maintenanceTaskData as initialMaintenanceTaskData, MaintenanceTask } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LogComplaintForm } from '@/components/dashboard/log-complaint-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getUserRole } from '@/lib/auth';
import type { UserRole } from '@/lib/roles';

const statusVariant = {
  'Todo': 'secondary',
  'In Progress': 'default',
  'Done': 'outline',
} as const;

const priorityVariant = {
    'High': 'destructive',
    'Medium': 'default',
    'Low': 'secondary',
} as const;

const KanbanBoard = ({ tasks }: { tasks: MaintenanceTask[] }) => {
    const statuses = ['Todo', 'In Progress', 'Done'] as const;
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start mt-4">
            {statuses.map(status => (
                <div key={status} className="space-y-4">
                    <h2 className="text-lg font-semibold px-1">{status} ({tasks.filter(t => t.status === status).length})</h2>
                    <div className="space-y-4 rounded-lg bg-secondary/50 p-2 min-h-[200px]">
                        {tasks.filter(t => t.status === status).map(task => (
                            <Card key={task.id}>
                                <CardHeader className="p-4">
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="text-base">{task.title}</CardTitle>
                                        <Badge variant={priorityVariant[task.priority]}>{task.priority}</Badge>
                                    </div>
                                    <CardDescription>{task.area}</CardDescription>
                                </CardHeader>
                                <CardContent className="p-4 pt-0 text-xs text-muted-foreground">
                                    <p>Assigned to: {task.assignedTo}</p>
                                    <p>Reported on: {task.reportedOn}</p>
                                </CardContent>
                            </Card>
                        ))}
                        {tasks.filter(t => t.status === status).length === 0 && (
                            <div className="text-center text-sm text-muted-foreground p-4 h-full flex items-center justify-center">
                                <p>No tasks in this column.</p>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};


export default function MaintenancePage() {
    const [maintenanceTaskData, setMaintenanceTaskData] = React.useState<MaintenanceTask[]>(initialMaintenanceTaskData);
    const [isDialogOpen, setIsDialogOpen] = React.useState(false);
    const [userRole, setUserRole] = React.useState<UserRole | null>(null);
    
    React.useEffect(() => {
        const fetchRole = async () => {
            const role = await getUserRole();
            setUserRole(role);
        }
        fetchRole();
    }, []);
    
    const villages = Array.from(new Set(maintenanceTaskData.map(task => task.village)));

    const handleAddTask = (newTask: Omit<MaintenanceTask, 'id' | 'reportedOn' | 'status'>) => {
        const newId = `MNT-${Math.floor(Math.random() * 1000) + 105}`;
        const reportedOn = new Date().toISOString().split('T')[0];

        setMaintenanceTaskData(prevTasks => [
            ...prevTasks,
            { ...newTask, id: newId, reportedOn, status: 'Todo' }
        ]);
        setIsDialogOpen(false);
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold font-headline">Citizen Complaints</h1>
                {userRole && userRole !== 'gp_head' && (
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4" /> Log Complaint
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Log a New Complaint or Task</DialogTitle>
                                <DialogDescription>
                                    Fill out the form below to report an issue or create a new maintenance task.
                                </DialogDescription>
                            </DialogHeader>
                            <LogComplaintForm onSubmit={handleAddTask} />
                        </DialogContent>
                    </Dialog>
                )}
            </div>
            
            <Tabs defaultValue={villages[0]} className="w-full">
                <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
                    {villages.map(village => (
                         <TabsTrigger key={village} value={village}>{village}</TabsTrigger>
                    ))}
                </TabsList>
                {villages.map(village => (
                    <TabsContent key={village} value={village}>
                        <KanbanBoard tasks={maintenanceTaskData.filter(t => t.village === village)} />
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    )
}
