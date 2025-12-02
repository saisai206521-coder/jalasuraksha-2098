'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { MaintenanceTask, allVillagePumpsData } from '@/lib/placeholder-data';
import { Textarea } from '../ui/textarea';

const villageNames = Array.from(new Set(allVillagePumpsData.map(p => p.villageName)));

const formSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  village: z.string().min(1, 'Please select a village.'),
  area: z.string().min(1, 'Area/Location is required'),
  assignedTo: z.string().min(1, 'Please assign this task.'),
  priority: z.enum(['High', 'Medium', 'Low']),
});

type LogComplaintFormProps = {
    onSubmit: (data: Omit<MaintenanceTask, 'id' | 'reportedOn' | 'status'>) => void;
}

export function LogComplaintForm({ onSubmit }: LogComplaintFormProps) {
  const [isPending, startTransition] = React.useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      village: '',
      area: '',
      assignedTo: 'Unassigned',
      priority: 'Medium',
    },
  });

  function handleFormSubmit(values: z.infer<typeof formSchema>) {
    startTransition(() => {
        onSubmit(values);
        toast({
            title: 'Success',
            description: 'New log entry created successfully.',
        });
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
        <FormField control={form.control} name="title" render={({ field }) => ( <FormItem><FormLabel>Title / Observation</FormLabel><FormControl><Input placeholder="e.g., Leakage near school" {...field} /></FormControl><FormMessage /></FormItem> )} />
        <FormField
            control={form.control}
            name="village"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Village</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select the village" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {villageNames.map(name => (
                                <SelectItem key={name} value={name}>{name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
            )}
        />
        <FormField control={form.control} name="area" render={({ field }) => ( <FormItem><FormLabel>Area / Location</FormLabel><FormControl><Input placeholder="e.g., Pipeline D4" {...field} /></FormControl><FormMessage /></FormItem> )} />
        <FormField control={form.control} name="assignedTo" render={({ field }) => ( <FormItem><FormLabel>Assign To</FormLabel><FormControl><Input placeholder="e.g., Ram Singh" {...field} /></FormControl><FormMessage /></FormItem> )} />
        
        <FormField
            control={form.control}
            name="priority"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Priority</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select priority" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="High">High</SelectItem>
                            <SelectItem value="Medium">Medium</SelectItem>
                            <SelectItem value="Low">Low</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
            )}
        />
       
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Logging...</> : 'Log Entry'}
        </Button>
      </form>
    </Form>
  );
}
