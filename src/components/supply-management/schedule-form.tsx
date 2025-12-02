
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Switch } from '../ui/switch';

export type SupplySchedule = {
  id: string;
  zoneName: string;
  startTime: string; // ISO format
  endTime: string; // ISO format
  pumpOrTank: string;
  status: 'Scheduled' | 'Ongoing' | 'Completed' | 'Missed' | 'Delayed';
  notifyPublic: boolean;
};

const formSchema = z.object({
  zoneName: z.string().min(1, 'Please select a zone.'),
  pumpOrTank: z.string().min(1, 'Please select a source.'),
  startTime: z.string().min(1, 'Start time is required.'),
  endTime: z.string().min(1, 'End time is required.'),
  notifyPublic: z.boolean(),
}).refine(data => new Date(data.endTime) > new Date(data.startTime), {
  message: 'End time must be after start time.',
  path: ['endTime'],
});

type ScheduleFormProps = {
    onSubmit: (data: Omit<SupplySchedule, 'id' | 'status'>) => void;
    schedule?: SupplySchedule | null;
}

export function ScheduleForm({ onSubmit, schedule }: ScheduleFormProps) {
  const [isPending, startTransition] = React.useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      zoneName: schedule?.zoneName || '',
      pumpOrTank: schedule?.pumpOrTank || '',
      startTime: schedule ? schedule.startTime.substring(0, 16) : '',
      endTime: schedule ? schedule.endTime.substring(0, 16) : '',
      notifyPublic: schedule?.notifyPublic || true,
    },
  });

  function handleFormSubmit(values: z.infer<typeof formSchema>) {
    startTransition(() => {
        // Here you would add the logic to check for overlapping schedules.
        // For now, we simulate success.
        onSubmit({ ...values, status: 'Scheduled' });
        toast({
            title: schedule ? 'Schedule Updated' : 'Schedule Created',
            description: `Supply for ${values.zoneName} has been scheduled successfully.`,
        });
    });
  }

  // Sample data - in a real app, this would come from Firestore
  const zones = ['Hamlet 1 & 2', 'Hamlet 3 & 4', 'Village Center', 'School Zone'];
  const sources = ['PMP-001', 'PMP-002', 'OHT-01', 'OHT-02'];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
        
        <FormField control={form.control} name="zoneName" render={({ field }) => (
            <FormItem>
                <FormLabel>Zone / Habitation</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select a zone" /></SelectTrigger></FormControl>
                    <SelectContent>{zones.map(z => <SelectItem key={z} value={z}>{z}</SelectItem>)}</SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )} />

        <FormField control={form.control} name="pumpOrTank" render={({ field }) => (
            <FormItem>
                <FormLabel>Source (Pump or Tank)</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select a source" /></SelectTrigger></FormControl>
                    <SelectContent>{sources.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )} />
        
        <div className="grid grid-cols-2 gap-4">
            <FormField control={form.control} name="startTime" render={({ field }) => ( <FormItem><FormLabel>Start Time</FormLabel><FormControl><Input type="datetime-local" {...field} /></FormControl><FormMessage /></FormItem> )} />
            <FormField control={form.control} name="endTime" render={({ field }) => ( <FormItem><FormLabel>End Time</FormLabel><FormControl><Input type="datetime-local" {...field} /></FormControl><FormMessage /></FormItem> )} />
        </div>

         <FormField
          control={form.control}
          name="notifyPublic"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
              <div className="space-y-0.5">
                <FormLabel>Notify Public Users?</FormLabel>
                <FormDescription>
                  Send alerts to citizens about this supply schedule.
                </FormDescription>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />
       
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : (schedule ? 'Save Changes' : 'Confirm Schedule')}
        </Button>
      </form>
    </Form>
  );
}
