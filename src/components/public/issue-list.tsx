
'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { publicIssuesData, PublicIssue } from '@/lib/placeholder-data';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { MessageSquare, Clock, CheckCircle, AlertTriangle, PlayCircle } from 'lucide-react';

const statusConfig = {
    'Pending Review': { variant: 'default', icon: Clock },
    'Approved': { variant: 'secondary', icon: CheckCircle },
    'Rejected': { variant: 'destructive', icon: AlertTriangle },
    'Assigned': { variant: 'secondary', icon: PlayCircle },
    'In-Progress': { variant: 'secondary', icon: PlayCircle },
    'Resolved': { variant: 'outline', icon: CheckCircle },
} as const;


function IssueCard({ issue }: { issue: PublicIssue }) {
    const config = statusConfig[issue.status] || { variant: 'default', icon: Clock };
    
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start gap-2">
                    <div>
                        <CardTitle className="text-lg">{issue.title}</CardTitle>
                        <CardDescription>
                            Reported in <span className="font-semibold">{issue.manualLocation}</span>
                        </CardDescription>
                    </div>
                    <Badge variant={config.variant as any} className="flex items-center gap-1.5">
                        <config.icon className="h-4 w-4" />
                        {issue.status}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">{issue.description}</p>
            </CardContent>
            <CardFooter className="text-xs text-muted-foreground">
                <p>Reported {formatDistanceToNow(new Date(issue.submittedAt), { addSuffix: true })}</p>
            </CardFooter>
        </Card>
    );
}


export function IssueList() {
    const issues = publicIssuesData; // In real app, this would be from a hook `useMyIssues()`

    if (issues.length === 0) {
        return (
            <div className="h-48 flex flex-col items-center justify-center rounded-lg border-2 border-dashed text-center">
                <MessageSquare className="h-10 w-10 text-muted-foreground" />
                <p className="mt-4 font-medium">You haven't reported any issues yet.</p>
                <p className="text-sm text-muted-foreground">Click "Raise New Issue" to get started.</p>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            {issues.map(issue => <IssueCard key={issue.id} issue={issue} />)}
        </div>
    );
}

