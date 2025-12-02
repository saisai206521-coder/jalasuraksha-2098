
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
import { Loader2, LocateFixed, Camera, UserSecret } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';


const formSchema = z.object({
  title: z.string().min(5, 'Please provide a more descriptive title.'),
  category: z.enum(['Illegal Connection', 'Leakage', 'Pipe Burst', 'Water Quality', 'Pump Noise', 'No Water Supply', 'Streetlight Out', 'Garbage Overflow', 'Blocked Drain', 'Road Damage', 'Other']),
  description: z.string().min(10, 'Please describe the issue in more detail.'),
  urgency: z.enum(['Low', 'Medium', 'High']),
  manualLocation: z.string().min(5, 'Please provide a clearer location description.'),
  isAnonymous: z.boolean(),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
  }),
});

type NewIssueFormProps = {
    onSubmit: () => void;
}

export function NewIssueForm({ onSubmit }: NewIssueFormProps) {
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      category: 'Leakage',
      description: '',
      urgency: 'Medium',
      manualLocation: '',
      isAnonymous: false,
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
        toast({ variant: 'destructive', title: 'Location not captured.', description: 'Please allow location access to submit.'});
        return;
    }
    console.log(values);
    // Here you would typically send the data to your backend
    onSubmit();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
        
        <FormField control={form.control} name="title" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Issue Title</FormLabel>
                <FormControl><Input placeholder="e.g., Water leaking from main road pipe" {...field} /></FormControl>
                <FormMessage />
            </FormItem> 
        )} />
        
        <FormField control={form.control} name="category" render={({ field }) => (
            <FormItem>
                <FormLabel>Issue Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                    <SelectContent>
                        <SelectItem value="Illegal Connection">Illegal Connection</SelectItem>
                        <SelectItem value="Leakage">Leakage</SelectItem>
                        <SelectItem value="Pipe Burst">Pipe Burst</SelectItem>
                        <SelectItem value="Water Quality">Water Quality Issue</SelectItem>
                        <SelectItem value="No Water Supply">No Water Supply</SelectItem>
                        <SelectItem value="Pump Noise">Pump Noise</SelectItem>
                        <SelectItem value="Streetlight Out">Streetlight Out</SelectItem>
                        <SelectItem value="Garbage Overflow">Garbage Overflow</SelectItem>
                        <SelectItem value="Blocked Drain">Blocked Drain</SelectItem>
                        <SelectItem value="Road Damage">Road Damage</SelectItem>
                        <SelectItem value="Other">Other Civic Issue</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )} />
       
        <FormField control={form.control} name="description" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Describe the Issue</FormLabel>
                <FormControl><Textarea placeholder="Please provide as much detail as possible..." {...field} /></FormControl>
                <FormMessage />
            </FormItem> 
        )} />

        <FormField control={form.control} name="manualLocation" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Location Description</FormLabel>
                <FormControl><Input placeholder="e.g., Near the banyan tree, opposite post office" {...field} /></FormControl>
                <FormDescription>Describe the location clearly.</FormDescription>
                <FormMessage />
            </FormItem> 
        )} />

        <FormField control={form.control} name="urgency" render={({ field }) => (
            <FormItem>
                <FormLabel>Urgency</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select urgency level" /></SelectTrigger></FormControl>
                    <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )} />
        
        <FormItem>
            <FormLabel>Attach Photo/Video Evidence</FormLabel>
            <Button type="button" variant="outline" className="w-full">
                <Camera className="mr-2 h-4 w-4"/> Upload Media
            </Button>
            <FormDescription>Evidence is crucial for taking action, especially for illegal connections.</FormDescription>
        </FormItem>

        <FormField
          control={form.control}
          name="isAnonymous"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm bg-amber-50 border-amber-200">
              <div className="space-y-0.5">
                <FormLabel className="flex items-center gap-2"><UserSecret/>Submit Anonymously</FormLabel>
                <FormDescription>
                  If you choose this, your name will not be shared with the Panchayat.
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
            Submit Issue
        </Button>
      </form>
    </Form>
  );
}
