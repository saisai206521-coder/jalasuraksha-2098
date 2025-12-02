'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, LocateFixed, Camera } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import type { Task } from './task-list';

const formSchema = z.object({
  manualLocationDescription: z.string().min(5, 'Please provide a more detailed location.'),
  leakType: z.enum(['Minor', 'Major', 'Burst']),
  description: z.string().min(10, 'Please describe the leak in more detail.'),
  mediaUrls: z.array(z.string()).optional(),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
  }),
});

type LeakageReportFormProps = {
    onSubmit: (data: Omit<Task, 'id' | 'reportedAt' | 'operatorId' | 'operatorName' | 'status'>) => void;
}

export function LeakageReportForm({ onSubmit }: LeakageReportFormProps) {
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      manualLocationDescription: '',
      leakType: 'Minor',
      description: '',
      mediaUrls: [],
      location: { latitude: 0, longitude: 0 }
    },
  });

  useEffect(() => {
    handleGetLocation();
  }, []);

  const handleGetLocation = () => {
    setIsGettingLocation(true);
    if (!navigator.geolocation) {
      toast({ variant: 'destructive', title: 'Geolocation is not supported by your browser.' });
      setIsGettingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        form.setValue('location', {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
        });
        toast({ title: 'Location captured successfully.' });
        setIsGettingLocation(false);
      },
      () => {
        toast({ variant: 'destructive', title: 'Unable to retrieve your location.' });
        setIsGettingLocation(false);
      }
    );
  };


  function handleFormSubmit(values: z.infer<typeof formSchema>) {
    if (values.location.latitude === 0) {
        toast({ variant: 'destructive', title: 'Location not captured.', description: 'Please capture your location before submitting.'});
        return;
    }
    onSubmit(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
        
        <FormField control={form.control} name="manualLocationDescription" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Manual Location Description</FormLabel>
                <FormControl><Input placeholder="e.g., Near the big banyan tree" {...field} /></FormControl>
                <FormDescription>Describe the location of the leak clearly.</FormDescription>
                <FormMessage />
            </FormItem> 
        )} />

        <FormItem>
            <FormLabel>GPS Location</FormLabel>
            <div className="flex items-center gap-2">
                 <Input 
                    value={
                        isGettingLocation 
                        ? 'Capturing location...' 
                        : form.getValues('location.latitude') !== 0 
                            ? `${form.getValues('location.latitude').toFixed(5)}, ${form.getValues('location.longitude').toFixed(5)}` 
                            : 'No location captured'
                    } 
                    readOnly 
                    className="bg-muted"
                />
                {isGettingLocation && <Loader2 className="animate-spin" />}
            </div>
            <FormDescription>Your current GPS coordinates are captured automatically.</FormDescription>
        </FormItem>
        
        <FormField control={form.control} name="leakType" render={({ field }) => (
            <FormItem>
                <FormLabel>Leak Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select leak type" /></SelectTrigger></FormControl>
                    <SelectContent>
                        <SelectItem value="Minor">Minor</SelectItem>
                        <SelectItem value="Major">Major</SelectItem>
                        <SelectItem value="Burst">Burst</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )} />
       
        <FormField control={form.control} name="description" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl><Textarea placeholder="Describe what you see..." {...field} /></FormControl>
                <FormMessage />
            </FormItem> 
        )} />
        
        <FormItem>
            <FormLabel>Upload Photos/Videos</FormLabel>
            <Button type="button" variant="outline" className="w-full">
                <Camera className="mr-2 h-4 w-4"/> Upload Media
            </Button>
            <FormDescription>This feature is for demonstration purposes.</FormDescription>
        </FormItem>

        <Button type="submit" className="w-full">
            Submit Report
        </Button>
      </form>
    </Form>
  );
}
