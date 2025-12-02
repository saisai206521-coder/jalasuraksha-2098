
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
import { Loader2, LocateFixed, Camera, Shield } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { Checkbox } from '../ui/checkbox';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const issueCategories = [
    "Illegal Connection",
    "Leakage",
    "Pipe Burst",
    "Water Quality",
    "Pump Noise",
    "No Water Supply",
    "Streetlight Out",
    "Garbage Overflow",
    "Blocked Drain",
    "Road Damage",
    "Other"
] as const;

const formSchema = z.object({
  category: z.enum(issueCategories),
  manualLocation: z.string().min(5, 'Please provide a more detailed location description.'),
  description: z.string().min(10, 'Please describe the issue in more detail.'),
  urgency: z.enum(['Low', 'Medium', 'High']),
  isAnonymous: z.boolean(),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
  }),
  mediaUrls: z.array(z.string()).optional(),
});

type NewIssueFormProps = {
    onSubmit: () => void;
}

export function NewIssueForm({ onSubmit }: NewIssueFormProps) {
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: 'Leakage',
      manualLocation: '',
      description: '',
      urgency: 'Medium',
      isAnonymous: true,
      location: { latitude: 0, longitude: 0 },
      mediaUrls: [],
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
    
    setIsSubmitting(true);
    // Simulate API submission
    setTimeout(() => {
        console.log("Submitting issue:", values);
        setIsSubmitting(false);
        onSubmit();
    }, 1500);
  }
  
  const selectedCategory = form.watch('category');

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
        
         <FormField
            control={form.control}
            name="isAnonymous"
            render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 bg-primary/5">
                    <div className="space-y-0.5">
                        <FormLabel className="text-base flex items-center gap-2"><Shield />Submit Anonymously</FormLabel>
                        <FormDescription>
                            Your name and contact details will not be shared with the Panchayat.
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
        
        <FormField control={form.control} name="category" render={({ field }) => (
            <FormItem>
                <FormLabel>Issue Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select the type of issue" /></SelectTrigger></FormControl>
                    <SelectContent>
                        {issueCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                    </SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )} />
        
        {selectedCategory === 'Illegal Connection' && (
             <Alert variant="destructive">
                <AlertTitle>Illegal Connection Reporting</AlertTitle>
                <AlertDescription>
                    All reports for illegal connections are treated with strict confidentiality. Your identity is protected.
                </AlertDescription>
            </Alert>
        )}

        <FormField control={form.control} name="manualLocation" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Location Description</FormLabel>
                <FormControl><Input placeholder="e.g., Near the big banyan tree, house with blue door" {...field} /></FormControl>
                <FormDescription>Describe the location clearly so the operator can find it.</FormDescription>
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
                <Button type="button" variant="outline" size="icon" onClick={handleGetLocation} disabled={isGettingLocation}>
                    {isGettingLocation ? <Loader2 className="animate-spin" /> : <LocateFixed />}
                </Button>
            </div>
        </FormItem>
        
        <FormField control={form.control} name="description" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Detailed Description</FormLabel>
                <FormControl><Textarea placeholder="Describe what you see, how long it has been happening, etc." {...field} rows={4} /></FormControl>
                <FormMessage />
            </FormItem> 
        )} />
        
        <FormItem>
            <FormLabel>Upload Photo/Video Evidence</FormLabel>
            <Button type="button" variant="outline" className="w-full">
                <Camera className="mr-2 h-4 w-4"/> Upload Media
            </Button>
            <FormDescription>A photo is mandatory for illegal connection reports.</FormDescription>
        </FormItem>
        
        <FormField control={form.control} name="urgency" render={({ field }) => (
            <FormItem>
                <FormLabel>Urgency Level</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="How urgent is this issue?" /></SelectTrigger></FormControl>
                    <SelectContent>
                        <SelectItem value="Low">Low (e.g., minor drip, streetlight out)</SelectItem>
                        <SelectItem value="Medium">Medium (e.g., steady leak, garbage overflow)</SelectItem>
                        <SelectItem value="High">High (e.g., pipe burst, no water, illegal motor)</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )} />

        <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : 'Submit Issue'}
        </Button>
      </form>
    </Form>
  );
}
