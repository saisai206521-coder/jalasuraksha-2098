
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarClock, PlusCircle, AlertCircle, Calendar as CalendarIcon,ChevronLeft, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { ScheduleForm, SupplySchedule } from '@/components/supply-management/schedule-form';
import { ScheduleCard } from '@/components/supply-management/schedule-card';
import { addDays, format, startOfWeek } from 'date-fns';
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const initialSchedules: SupplySchedule[] = [
    { id: 'sch-1', zoneName: 'Hamlet 1 & 2', startTime: '2024-08-15T06:00', endTime: '2024-08-15T08:00', status: 'Completed', pumpOrTank: 'PMP-001', notifyPublic: true },
    { id: 'sch-2', zoneName: 'Hamlet 3 & 4', startTime: '2024-08-15T08:30', endTime: '2024-08-15T10:30', status: 'Ongoing', pumpOrTank: 'PMP-001', notifyPublic: true },
    { id: 'sch-3', zoneName: 'Village Center', startTime: '2024-08-15T17:00', endTime: '2024-08-15T19:00', status: 'Scheduled', pumpOrTank: 'OHT-02', notifyPublic: true },
    { id: 'sch-4', zoneName: 'School Zone', startTime: '2024-08-15T11:00', endTime: '2024-08-15T12:00', status: 'Missed', pumpOrTank: 'PMP-002', notifyPublic: false },
];

export default function SupplyManagementPage() {
    const [schedules, setSchedules] = useState<SupplySchedule[]>(initialSchedules);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedSchedule, setSelectedSchedule] = useState<SupplySchedule | null>(null);
    const [currentDate, setCurrentDate] = useState(new Date());

    const handleFormSubmit = (data: Omit<SupplySchedule, 'id'>) => {
        if (selectedSchedule) {
            // Update existing
            setSchedules(schedules.map(s => s.id === selectedSchedule.id ? { ...s, ...data } : s));
        } else {
            // Add new
            const newSchedule: SupplySchedule = {
                id: `sch-${Date.now()}`,
                ...data,
            };
            setSchedules([...schedules, newSchedule]);
        }
        setIsFormOpen(false);
        setSelectedSchedule(null);
    };

    const handleEdit = (schedule: SupplySchedule) => {
        setSelectedSchedule(schedule);
        setIsFormOpen(true);
    };

    const handleDelete = (id: string) => {
        setSchedules(schedules.filter(s => s.id !== id));
    };

    const todaySchedules = schedules
        .filter(s => new Date(s.startTime).toDateString() === currentDate.toDateString())
        .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
        
    const weekStartsOn = 1; // Monday
    const weekStart = startOfWeek(currentDate, { weekStartsOn });
    const weekDates = Array.from({ length: 7 }).map((_, i) => addDays(weekStart, i));

    return (
        <Tabs defaultValue="daily">
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            <CalendarClock className="h-6 w-6 text-primary" />
                            Supply Schedule Management
                        </CardTitle>
                        <CardDescription>Plan, monitor, and publish daily water supply schedules for all zones.</CardDescription>
                    </div>
                     <div className="flex items-center gap-2">
                        <TabsList>
                            <TabsTrigger value="daily">Daily</TabsTrigger>
                            <TabsTrigger value="weekly">Weekly</TabsTrigger>
                        </TabsList>
                        <Dialog open={isFormOpen} onOpenChange={(isOpen) => {
                            setIsFormOpen(isOpen);
                            if (!isOpen) setSelectedSchedule(null);
                        }}>
                            <DialogTrigger asChild>
                                <Button>
                                    <PlusCircle className="mr-2 h-4 w-4" /> Create New Schedule
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>{selectedSchedule ? 'Edit' : 'Create'} Supply Schedule</DialogTitle>
                                    <DialogDescription>Fill in the details to plan a water supply window.</DialogDescription>
                                </DialogHeader>
                                <ScheduleForm onSubmit={handleFormSubmit} schedule={selectedSchedule} />
                            </DialogContent>
                        </Dialog>
                    </div>
                </CardHeader>
                <CardContent>
                     <div className="flex justify-between items-center mb-4 p-2 rounded-md bg-muted/50">
                        <Button variant="outline" size="icon" onClick={() => setCurrentDate(addDays(currentDate, -1))}><ChevronLeft/></Button>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant={"outline"} className="w-[280px] justify-start text-left font-normal">
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {format(currentDate, "PPP")}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar mode="single" selected={currentDate} onSelect={(day) => day && setCurrentDate(day)} initialFocus />
                            </PopoverContent>
                        </Popover>
                        <Button variant="outline" size="icon" onClick={() => setCurrentDate(addDays(currentDate, 1))}><ChevronRight/></Button>
                    </div>
                </CardContent>
            </Card>

            <TabsContent value="daily" className="mt-6">
                <div className="space-y-4">
                    {todaySchedules.length > 0 ? (
                        todaySchedules.map(schedule => (
                            <ScheduleCard key={schedule.id} schedule={schedule} onEdit={handleEdit} onDelete={handleDelete} />
                        ))
                    ) : (
                        <div className="h-48 flex flex-col items-center justify-center rounded-lg border-2 border-dashed text-center">
                            <AlertCircle className="h-10 w-10 text-muted-foreground" />
                            <p className="mt-4 font-medium">No schedules found for {format(currentDate, "PPP")}.</p>
                            <p className="text-sm text-muted-foreground">Click "Create New Schedule" to add one.</p>
                        </div>
                    )}
                </div>
            </TabsContent>

             <TabsContent value="weekly" className="mt-6">
                <div className="grid grid-cols-7 border rounded-lg overflow-hidden">
                    {weekDates.map(date => (
                        <div key={date.toString()} className="border-r last:border-r-0">
                            <div className="p-2 text-center border-b bg-muted/50">
                                <p className="text-sm font-bold">{format(date, 'EEE')}</p>
                                <p className="text-xs text-muted-foreground">{format(date, 'd')}</p>
                            </div>
                            <div className="p-2 space-y-2 min-h-[100px]">
                                {schedules.filter(s => new Date(s.startTime).toDateString() === date.toDateString())
                                .map(s => (
                                    <div key={s.id} className="text-xs p-1 rounded-md bg-blue-100 border border-blue-200">
                                        <p className="font-semibold truncate">{s.zoneName}</p>
                                        <p className="text-blue-800">{`${format(new Date(s.startTime), 'HH:mm')}`}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </TabsContent>
        </Tabs>
    );
}
