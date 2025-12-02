
'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { leakageReports as initialReports } from '@/lib/placeholder-data';
import type { LeakageReport } from '@/components/dashboard/leakage-approval-list';
import { Loader2, ArrowLeft, User, MapPin, Wrench, Calendar, Check, X, MessageSquare, Camera } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import Image from 'next/image';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';


const statusConfig = {
    'Pending Approval': { variant: 'default', icon: Calendar, label: 'Pending Approval' },
    'Approved': { variant: 'secondary', icon: Check, label: 'Approved' },
    'Rejected': { variant: 'destructive', icon: X, label: 'Rejected' },
    'In Progress': { variant: 'default', icon: Wrench, label: 'Repair In Progress' },
    'Resolved': { variant: 'default', icon: Check, label: 'Pending Verification' },
    'Closed': { variant: 'outline', icon: Check, label: 'Verified & Closed' },
    'Rework': { variant: 'destructive', icon: Wrench, label: 'Rework Required' },
} as const;


export default function LeakageApprovalDetailPage() {
    const router = useRouter();
    const params = useParams();
    const { toast } = useToast();
    const id = params.id as string;
    
    // In a real app, this would be a fetch from a database using the ID.
    // For now, we find it from the placeholder data.
    const [report, setReport] = useState<LeakageReport | undefined>(initialReports.find(r => r.id === id));
    const [comments, setComments] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!report) {
        return <div className="flex items-center justify-center h-full"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }

    const handleAction = (action: 'approve' | 'reject') => {
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            if (action === 'approve') {
                setReport({ ...report, status: 'Closed', verifiedAt: new Date().toISOString(), engineerComments: comments });
                toast({ title: 'Task Verified', description: 'The leakage report has been marked as Closed.' });
            } else {
                if (!comments) {
                     toast({ variant: 'destructive', title: 'Rework reason is required.' });
                     setIsSubmitting(false);
                     return;
                }
                setReport({ ...report, status: 'Rework', engineerComments: comments });
                toast({ variant: 'destructive', title: 'Rework Assigned', description: 'The task has been sent back to the operator for rework.' });
            }
            setIsSubmitting(false);
            router.push('/leakage-approvals');
        }, 1000);
    }
    
    const config = statusConfig[report.status];

    return (
        <div className="max-w-4xl mx-auto">
            <Button variant="outline" onClick={() => router.back()} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to List
            </Button>
            
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-2xl">{report.manualLocationDescription}</CardTitle>
                            <CardDescription>Leakage repair verification for task #{report.id}</CardDescription>
                        </div>
                         <Badge variant={config.variant} className="flex items-center gap-1.5 text-base px-3 py-1">
                            <config.icon className="h-4 w-4" />
                            {config.label}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Task Details</h3>
                        <div className="space-y-2 text-sm">
                            <p className="flex items-center gap-2"><User className="h-4 w-4 text-muted-foreground" /> <strong>Operator:</strong> {report.operatorName}</p>
                            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground" /> <strong>Location:</strong> {report.manualLocationDescription}</p>
                            <p className="flex items-center gap-2"><Wrench className="h-4 w-4 text-muted-foreground" /> <strong>Leak Type:</strong> {report.leakType}</p>
                            <p className="flex items-center gap-2"><Calendar className="h-4 w-4 text-muted-foreground" /> <strong>Reported:</strong> {format(new Date(report.reportedAt), 'PPP p')}</p>
                            {report.repairEndedAt && <p className="flex items-center gap-2"><Check className="h-4 w-4 text-muted-foreground" /> <strong>Completed:</strong> {format(new Date(report.repairEndedAt), 'PPP p')}</p>}
                        </div>
                         <Separator />
                        <div>
                             <h4 className="font-semibold mb-2">Operator's Description</h4>
                             <p className="text-sm text-muted-foreground p-3 bg-muted rounded-md">{report.description}</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Evidence from Operator</h3>
                         <div className="grid grid-cols-2 gap-4">
                            {report.mediaUrls && report.mediaUrls.length > 0 ? (
                                report.mediaUrls.map((url, index) => (
                                    <Image key={index} src={url} alt={`Evidence ${index + 1}`} width={200} height={150} className="rounded-md border object-cover" />
                                ))
                            ) : (
                                <div className="col-span-2 text-center text-muted-foreground p-4 border border-dashed rounded-md">
                                    <Camera className="mx-auto h-8 w-8 mb-2"/>
                                    No evidence was uploaded by the operator.
                                </div>
                            )}
                        </div>
                    </div>
                </CardContent>
                
                <CardFooter className="flex-col items-stretch gap-4 p-6 bg-muted/50 border-t">
                    <h3 className="font-semibold text-lg">Verification Action</h3>
                    <div className="space-y-2">
                        <Label htmlFor="comments">Engineer's Comments / Rework Reason</Label>
                        <Textarea 
                            id="comments" 
                            placeholder="Add your comments here. This is mandatory if you are assigning for rework."
                            value={comments}
                            onChange={(e) => setComments(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2 justify-end">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="destructive" disabled={isSubmitting}>
                                     <X className="mr-2 h-4 w-4" /> Assign for Rework
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This will send the task back to the operator with your comments for rework.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleAction('reject')}>Confirm Rework</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>

                        <Button onClick={() => handleAction('approve')} disabled={isSubmitting}>
                            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            <Check className="mr-2 h-4 w-4" /> Verify and Close Task
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
