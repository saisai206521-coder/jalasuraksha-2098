'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { IssueList } from '@/components/public/issue-list';

export default function IssuesPage() {

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>My Issues</CardTitle>
          <CardDescription>
            Track the status of issues you have reported.
          </CardDescription>
        </div>
        <Button asChild>
          <Link href="/issues/new">
            <PlusCircle className="mr-2 h-4 w-4" /> Raise New Issue
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <IssueList />
      </CardContent>
    </Card>
  );
}
