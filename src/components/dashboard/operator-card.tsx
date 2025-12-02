'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Phone, Edit, UserX, CheckCircle, ListTodo, UserCog } from 'lucide-react';
import Link from 'next/link';
import type { Operator } from '@/lib/operator-data';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';


export function OperatorCard({ operator }: { operator: Operator }) {
    const totalTasks = operator.completedTasks + operator.pendingTasks;
    const completionPercentage = totalTasks > 0 ? (operator.completedTasks / totalTasks) * 100 : 0;

    return (
        <Card className="flex flex-col">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg">{operator.name}</CardTitle>
                        <CardDescription>{operator.assignedVillage}</CardDescription>
                    </div>
                    <Badge variant={operator.status === 'Active' ? 'secondary' : 'destructive'}>
                        {operator.status}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
                 <div className="text-sm text-muted-foreground flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>{operator.contactNumber}</span>
                </div>
                 <div className="text-sm text-muted-foreground flex items-center gap-2">
                    <UserCog className="h-4 w-4" />
                    <span>{operator.role || 'Operator'}</span>
                </div>
                <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span className="flex items-center gap-1"><CheckCircle className="h-3 w-3 text-green-500" /> Completed: {operator.completedTasks}</span>
                        <span className="flex items-center gap-1"><ListTodo className="h-3 w-3 text-yellow-500" /> Pending: {operator.pendingTasks}</span>
                    </div>
                    <Progress value={completionPercentage} aria-label={`${completionPercentage}% of tasks completed`} />
                </div>
            </CardContent>
            <CardFooter className="p-0">
                <Separator />
                <div className="flex w-full p-2 justify-end gap-2">
                     <Link href={`/operator-management/edit/${operator.id}`}>
                        <Button variant="outline" size="sm"><Edit className="mr-2 h-4 w-4" /> Edit</Button>
                    </Link>

                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="sm"><UserX className="mr-2 h-4 w-4" /> Deactivate</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure you want to deactivate {operator.name}?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will prevent the operator from logging in or being assigned new tasks. This action can be undone later.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction>Deactivate</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardFooter>
        </Card>
    );
}
    
