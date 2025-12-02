
'use client';

import React from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { Clock, CheckCircle, XCircle, Wrench, Repeat, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export interface LeakageReport {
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
  verifiedAt?: string;
  engineerComments?: string;
}

const statusConfig = {
    'Pending Approval': { variant: 'default', icon: Clock, label: 'Pending Approval' },
    'Approved': { variant: 'secondary', icon: CheckCircle, label: 'Approved' },
    'Rejected': { variant: 'destructive', icon: XCircle, label: 'Rejected' },
    'In Progress': { variant: 'default', icon: Wrench, label: 'Repair In Progress' },
    'Resolved': { variant: 'default', icon: CheckCircle, label: 'Pending Verification' },
    'Closed': { variant: 'outline', icon: CheckCircle, label: 'Verified & Closed' },
    'Rework': { variant: 'destructive', icon: Repeat, label: 'Rework Required' },
} as const;


function ApprovalCard({ report }: { report: LeakageReport; }) {
    const config = statusConfig[report.status];
    
    return (
        <Link href={`/leakage-approvals/${report.id}`}>
            <Card className="cursor-pointer hover:border-primary transition-all">
                <CardHeader className="p-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-base">{report.manualLocationDescription}</CardTitle>
                            <CardDescription>By {report.operatorName}</CardDescription>
                        </div>
                        <Badge variant={config.variant} className="flex items-center gap-1.5 whitespace-nowrap">
                            <config.icon className="h-3.5 w-3.5" />
                            {config.label}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="p-4 pt-0 text-sm text-muted-foreground">
                    <p>Reported {formatDistanceToNow(new Date(report.reportedAt), { addSuffix: true })}</p>
                </CardContent>
            </Card>
        </Link>
    );
}

export function LeakageApprovalList({ reports }: { reports: LeakageReport[]; }) {
    if (reports.length === 0) {
        return (
            <div className="h-48 flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-sm font-medium text-muted-foreground">No tasks are currently pending verification.</p>
                <p className="text-xs text-muted-foreground">Completed tasks from operators will appear here.</p>
            </div>
        );
    }
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports.map((report) => <ApprovalCard key={report.id} report={report} />)}
        </div>
    )
}
