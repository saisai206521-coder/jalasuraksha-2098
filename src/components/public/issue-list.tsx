'use client';

import React from 'react';
import { publicIssuesData, PublicIssue } from '@/lib/placeholder-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { Clock, CheckCircle, AlertCircle, Wrench, CircleSlash, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

const statusConfig = {
  'Pending Review': { variant: 'default', icon: Clock, label: 'Pending Review' },
  'Approved': { variant: 'secondary', icon: CheckCircle, label: 'Approved' },
  'Rejected': { variant: 'destructive', icon: CircleSlash, label: 'Rejected' },
  'Assigned': { variant: 'secondary', icon: CheckCircle, label: 'Assigned' },
  'In-Progress': { variant: 'default', icon: Wrench, label: 'In Progress' },
  'Resolved': { variant: 'outline', icon: CheckCircle, label: 'Resolved' },
} as const;

function IssueCard({ issue }: { issue: PublicIssue }) {
  const config = statusConfig[issue.status];
  
  return (
    <Card>
      <CardHeader className="p-4">
        <div className="flex justify-between items-start gap-4">
          <div>
            <CardTitle className="text-base">{issue.title}</CardTitle>
            <CardDescription>{issue.manualLocation}</CardDescription>
          </div>
          <Badge variant={config.variant} className="flex items-center gap-1.5 whitespace-nowrap">
            <config.icon className="h-3.5 w-3.5" />
            {config.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 text-sm text-muted-foreground">
        <p>{issue.description}</p>
        <div className="flex justify-between items-center mt-2 text-xs">
           <Badge variant="secondary">{issue.category}</Badge>
           <span>Reported {formatDistanceToNow(new Date(issue.submittedAt), { addSuffix: true })}</span>
        </div>
      </CardContent>
    </Card>
  );
}

export function IssueList() {
  const [issues] = React.useState<PublicIssue[]>(publicIssuesData);
  
  if (issues.length === 0) {
    return (
      <div className="h-48 flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
        <MessageSquare className="h-12 w-12 text-muted-foreground" />
        <p className="mt-4 text-sm font-medium text-muted-foreground">You haven't reported any issues yet.</p>
        <p className="text-xs text-muted-foreground">Click "Raise New Issue" to get started.</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      {issues.map(issue => <IssueCard key={issue.id} issue={issue} />)}
    </div>
  );
}
