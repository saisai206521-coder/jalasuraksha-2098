
'use client';

import React from 'react';
import { publicIssuesData, PublicIssue } from '@/lib/placeholder-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format, formatDistanceToNow } from 'date-fns';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  HelpCircle,
  MessageSquare,
  MoreVertical,
  XCircle,
  Users
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '../ui/button';

const statusConfig = {
  'Pending Review': { variant: 'default', icon: Clock },
  'Approved': { variant: 'secondary', icon: CheckCircle2 },
  'Rejected': { variant: 'destructive', icon: XCircle },
  'Assigned': { variant: 'secondary', icon: Users },
  'In-Progress': { variant: 'default', icon: Clock },
  'Resolved': { variant: 'outline', icon: CheckCircle2 },
};

const getCategoryIcon = (category: PublicIssue['category']) => {
  switch (category) {
    case 'Illegal Connection':
      return <HelpCircle className="h-5 w-5 text-red-600" />;
    case 'Leakage':
      return <AlertCircle className="h-5 w-5 text-blue-600" />;
    default:
      return <MessageSquare className="h-5 w-5 text-gray-500" />;
  }
};

function IssueCard({ issue }: { issue: PublicIssue }) {
  const config = statusConfig[issue.status] || { variant: 'default', icon: HelpCircle };
  
  return (
    <Card>
      <CardHeader className="flex-row items-start gap-4 space-y-0 p-4">
        <div className="bg-muted p-2 rounded-full">
          {getCategoryIcon(issue.category)}
        </div>
        <div className="flex-1">
          <CardTitle className="text-base">{issue.title}</CardTitle>
          <CardDescription>
            {issue.manualLocation} &bull; {formatDistanceToNow(new Date(issue.submittedAt), { addSuffix: true })}
          </CardDescription>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon"><MoreVertical/></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>View Details</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <Badge variant={config.variant as any}>
            <config.icon className="mr-1.5 h-3.5 w-3.5"/>
            {issue.status}
        </Badge>
      </CardContent>
    </Card>
  );
}

export function IssueList() {
  // In a real app, you'd fetch this data based on the logged-in user's ID
  const myIssues = publicIssuesData;

  if (myIssues.length === 0) {
    return (
      <div className="h-48 flex flex-col items-center justify-center rounded-lg border-2 border-dashed text-center">
        <MessageSquare className="h-10 w-10 text-muted-foreground" />
        <p className="mt-4 font-medium">You haven't reported any issues yet.</p>
        <p className="text-sm text-muted-foreground">Click "Raise New Issue" to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {myIssues.map(issue => (
        <IssueCard key={issue.id} issue={issue} />
      ))}
    </div>
  );
}
