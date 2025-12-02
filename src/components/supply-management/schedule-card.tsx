
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Clock, CheckCircle, AlertTriangle, XCircle, MoreVertical, Calendar, Droplets, Power, Edit, Trash2 } from 'lucide-react';
import { SupplySchedule } from './schedule-form';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface ScheduleCardProps {
    schedule: SupplySchedule;
    onEdit: (schedule: SupplySchedule) => void;
    onDelete: (id: string) => void;
}

const statusConfig = {
    Scheduled: { icon: Clock, color: 'bg-yellow-500', label: 'Scheduled' },
    Ongoing: { icon: Clock, color: 'bg-blue-500', label: 'Ongoing' },
    Completed: { icon: CheckCircle, color: 'bg-green-500', label: 'Completed' },
    Missed: { icon: XCircle, color: 'bg-red-500', label: 'Missed' },
    Delayed: { icon: AlertTriangle, color: 'bg-orange-500', label: 'Delayed' },
};

export function ScheduleCard({ schedule, onEdit, onDelete }: ScheduleCardProps) {
    const { icon: Icon, color, label } = statusConfig[schedule.status];

    const formatTime = (isoString: string) => format(new Date(isoString), 'hh:mm a');

    return (
        <Card className="overflow-hidden">
            <div className={cn("p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-l-4", 
                schedule.status === 'Ongoing' ? 'border-blue-500' :
                schedule.status === 'Completed' ? 'border-green-500' :
                schedule.status === 'Scheduled' ? 'border-yellow-500' :
                'border-red-500'
            )}>
                <div className="flex-1 space-y-1">
                    <p className="font-bold text-lg">{schedule.zoneName}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{`${formatTime(schedule.startTime)} - ${formatTime(schedule.endTime)}`}</span>
                    </div>
                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        {schedule.pumpOrTank.startsWith('PMP') ? <Power className="h-4 w-4 text-green-600" /> : <Droplets className="h-4 w-4 text-blue-600" />}
                        <span>Source: {schedule.pumpOrTank}</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <Badge className={cn("text-white", color)}>
                        <Icon className="mr-1.5 h-3 w-3" />
                        {label}
                    </Badge>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <MoreVertical className="h-5 w-5" />
                                <span className="sr-only">Options</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onEdit(schedule)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onDelete(schedule.id)} className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </Card>
    );
}
