
'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { assetData, Asset } from '@/lib/asset-data';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  asset_name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  asset_type: z.enum(['Pump', 'Motor', 'Pipeline', 'Valve', 'Overhead Tank', 'Storage Tank', 'Borewell', 'Flow Meter', 'Treatment Unit', 'Chlorination Unit', 'Distribution Line', 'Source']),
  location: z.object({
      village: z.string().min(1, { message: 'Please select a village.' }),
  }),
  operational_status: z.enum(['Working', 'Not Working', 'Intermittent']),
  condition: z.enum(['Good', 'Average', 'Poor']),
  installation_date: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Installation date is required" }),
});

export default function AssetEditPage() {
    const router = useRouter();
    const params = useParams();
    const { toast } = useToast();
    const id = params.id as string;
    const isNew = id === 'new';

    const existingAsset = isNew ? null : assetData.find(op => op.asset_id === id);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            asset_name: existingAsset?.asset_name || '',
            asset_type: existingAsset?.asset_type || 'Pump',
            location: {
                village: existingAsset?.location.village || '',
            },
            operational_status: existingAsset?.operational_status || 'Working',
            condition: existingAsset?.condition || 'Good',
            installation_date: existingAsset?.installation_date || '',
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        if (isNew) {
            const newAsset: Asset = {
                asset_id: `ASSET-NEW-${Date.now()}`,
                ...values,
                is_active: true,
            };
            // This is a temporary solution for client-side state management.
            // In a real app, this would trigger a global state update or re-fetch.
            try {
                localStorage.setItem('newly_created_asset', JSON.stringify(newAsset));
            } catch (error) {
                console.error("Could not save to localStorage", error);
            }
        }

        toast({
            title: isNew ? 'Asset Created' : 'Asset Updated',
            description: `${values.asset_name} has been successfully saved.`,
        });
        router.push('/asset-directory');
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>{isNew ? 'Add New Asset' : 'Edit Asset Details'}</CardTitle>
                <CardDescription>
                    {isNew ? 'Fill in the form to add a new asset to the directory.' : `Editing details for ${existingAsset?.asset_name}.`}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
                        <FormField
                            control={form.control}
                            name="asset_name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Asset Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Main Borewell Pump" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="asset_type"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Asset Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select asset type" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="Pump">Pump</SelectItem>
                                        <SelectItem value="Valve">Valve</SelectItem>
                                        <SelectItem value="Pipeline">Pipeline</SelectItem>
                                        <SelectItem value="Overhead Tank">Overhead Tank</SelectItem>
                                        <SelectItem value="Borewell">Borewell</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                       <FormField
                            control={form.control}
                            name="location.village"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Assigned Village</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a village" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="Lepakshi">Lepakshi</SelectItem>
                                        <SelectItem value="Kothapatnam">Kothapatnam</SelectItem>
                                        <SelectItem value="Chettipalayam">Chettipalayam</SelectItem>
                                        <SelectItem value="Melur">Melur</SelectItem>
                                        <SelectItem value="Kunuthuru">Kunuthuru</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="installation_date"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Installation Date</FormLabel>
                                    <FormControl>
                                        <Input type="date" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="operational_status"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Operational Status</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Set status" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="Working">Working</SelectItem>
                                        <SelectItem value="Not Working">Not Working</SelectItem>
                                        <SelectItem value="Intermittent">Intermittent</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="condition"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Condition</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Set condition" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="Good">Good</SelectItem>
                                        <SelectItem value="Average">Average</SelectItem>
                                        <SelectItem value="Poor">Poor</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        
                         <div className="flex gap-2">
                            <Button type="submit">Save Changes</Button>
                            <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
