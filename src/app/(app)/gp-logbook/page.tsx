'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ClipboardList } from 'lucide-react';

export default function GpLogbookPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ClipboardList className="h-6 w-6 text-primary" />
          GP Log Book
        </CardTitle>
        <CardDescription>
          This is the placeholder for the Gram Panchayat Log Book.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Log entries and daily activities will be displayed here.
        </p>
      </CardContent>
    </Card>
  );
}
