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
import { Switch } from '../ui/switch';

const issueCategories = [
    "Illegal Connection",
    "Leakage",
    "Pipe Burst",
    "Water Quality",
    "No Water Supply",
    "Pump Noise",
    "Garbage Overflow",
    "Blocked Drain",
    "Streetlight Out",
    "Road Damage",
    "Other"
];

const formSchema = z.object({
  title: z.string().min(5, 'Please provide a short, clear title.'),
  category: z.string().min(1, 'Please select a category.'),
  description: z.string().min(10, 'Please describe the issue in more detail.'),
  urgency: z.enum(['Low', 'Medium', 'High']),
  manualLocation: z.string().min(5, 'Please provide a more detailed location description.'),
  isAnonymous: z.boolean(),
  location: z.object({
    latitude: z.number().optional(),
    longitude: z.number().optional(),
  }),
});

type NewIssueFormProps = {
    onSubmit: (data: z.infer<typeof formSchema>) => void;
}

export function NewIssueForm({ onSubmit }: NewIssueFormProps) {
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      category: '',
      description: '',
      urgency: 'Medium',
      manualLocation: '',
      isAnonymous: false,
      location: {}
    },
  });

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
    onSubmit(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
        
        <FormField control={form.control} name="title" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Issue Title</FormLabel>
                <FormControl><Input placeholder="e.g., Water leaking from main pipe" {...field} /></FormControl>
                <FormMessage />
            </FormItem> 
        )} />

        <FormField control={form.control} name="category" render={({ field }) => (
            <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select the type of issue" /></SelectTrigger></FormControl>
                    <SelectContent>{issueCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}</SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )} />

        <FormField control={form.control} name="description" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl><Textarea placeholder="Provide more details about what you see..." {...field} /></FormControl>
                <FormMessage />
            </FormItem> 
        )} />

        <FormField control={form.control} name="manualLocation" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Location Description</FormLabel>
                <FormControl><Input placeholder="e.g., Near the banyan tree, opposite the school" {...field} /></FormControl>
                <FormDescription>Describe the location of the issue clearly.</FormDescription>
                <FormMessage />
            </FormItem> 
        )} />

        <FormItem>
            <FormLabel>GPS Location (Optional)</FormLabel>
            <div className="flex items-center gap-2">
                 <Input 
                    value={
                        isGettingLocation 
                        ? 'Capturing location...' 
                        : form.getValues('location.latitude')
                            ? `${form.getValues('location.latitude')?.toFixed(5)}, ${form.getValues('location.longitude')?.toFixed(5)}` 
                            : 'No location captured'
                    } 
                    readOnly 
                    className="bg-muted"
                />
                <Button type="button" variant="outline" size="icon" onClick={handleGetLocation} disabled={isGettingLocation}>
                    {isGettingLocation ? <Loader2 className="animate-spin" /> : <LocateFixed />}
                </Button>
            </div>
            <FormDescription>Click the button to capture your current GPS coordinates.</FormDescription>
        </FormItem>
        
        <FormField control={form.control} name="urgency" render={({ field }) => (
            <FormItem>
                <FormLabel>Urgency</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select urgency level" /></SelectTrigger></FormControl>
                    <SelectContent>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )} />
        
        <FormItem>
            <FormLabel>Upload Photo/Video (Mandatory)</FormLabel>
            <Button type="button" variant="outline" className="w-full">
                <Camera className="mr-2 h-4 w-4"/> Upload Media
            </Button>
            <FormDescription>Evidence is required, especially for illegal connection reports.</FormDescription>
        </FormItem>

         <FormField
          control={form.control}
          name="isAnonymous"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
              <div className="space-y-0.5">
                <FormLabel>Report Anonymously</FormLabel>
                <FormDescription>
                  If you check this, your name will not be shared with the authorities.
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

        <Button type="submit" className="w-full">
            Submit Report
        </Button>
      </form>
    </Form>
  );
}
