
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
import { Loader2, MapPin, Camera, User } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';


const issueCategories = [
    'Illegal Connection', 'Leakage', 'Pipe Burst', 'Water Quality', 'Pump Noise', 'No Water Supply',
    'Streetlight Out', 'Garbage Overflow', 'Blocked Drain', 'Road Damage', 'Other'
] as const;

const formSchema = z.object({
  title: z.string().min(5, 'Please provide a short, clear title.'),
  category: z.enum(issueCategories),
  description: z.string().min(10, 'Please describe the issue in more detail.'),
  urgency: z.enum(['Low', 'Medium', 'High']),
  manualLocation: z.string().min(5, 'Please describe the location.'),
  isAnonymous: z.boolean(),
  location: z.object({
    latitude: z.number().optional(),
    longitude: z.number().optional(),
  }).optional(),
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
    // In a real app, you would send this data to your backend/Firestore
    console.log(values);
    onSubmit();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
        
        <FormField control={form.control} name="title" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Issue Title</FormLabel>
                <FormControl><Input placeholder="e.g., Pipe leaking near school" {...field} /></FormControl>
                <FormMessage />
            </FormItem> 
        )} />

        <FormField control={form.control} name="category" render={({ field }) => (
            <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select issue category" /></SelectTrigger></FormControl>
                    <SelectContent>{issueCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )} />
       
        <FormField control={form.control} name="description" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Detailed Description</FormLabel>
                <FormControl><Textarea placeholder="Describe what you see, how long it has been an issue, etc." {...field} /></FormControl>
                <FormMessage />
            </FormItem> 
        )} />
        
        <FormField control={form.control} name="manualLocation" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Location Description</FormLabel>
                <FormControl><Input placeholder="e.g., Opposite the ration shop, Ward 3" {...field} /></FormControl>
                <FormMessage />
            </FormItem> 
        )} />

        <FormItem>
            <FormLabel>GPS Location (Optional)</FormLabel>
            <Button type="button" variant="outline" className="w-full" onClick={handleGetLocation}>
                {isGettingLocation ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <MapPin className="mr-2 h-4 w-4"/>}
                Capture Current GPS Location
            </Button>
            <FormDescription>
                {form.watch('location.latitude') ? `Captured: ${form.getValues('location.latitude')?.toFixed(5)}, ${form.getValues('location.longitude')?.toFixed(5)}` : 'Click to capture your precise location.'}
            </FormDescription>
        </FormItem>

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
            <FormLabel>Upload Photo (Optional)</FormLabel>
            <Button type="button" variant="outline" className="w-full">
                <Camera className="mr-2 h-4 w-4"/> Upload Media
            </Button>
            <FormDescription>A photo helps us understand the problem better.</FormDescription>
        </FormItem>

        <FormField
          control={form.control}
          name="isAnonymous"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm bg-blue-50/50">
              <div className="space-y-0.5">
                <FormLabel className="flex items-center gap-2"><User className="h-4 w-4"/>Submit Anonymously</FormLabel>
                <FormDescription>
                  If you check this, your name will not be shared with the Panchayat.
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
