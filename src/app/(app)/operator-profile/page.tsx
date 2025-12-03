
'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Settings } from 'lucide-react';
import { useFirebase } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { doc, setDoc } from 'firebase/firestore';
import { useOperatorProfile, OperatorProfile } from '@/hooks/use-pump-data';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter } from 'next/navigation';

const profileSchema = z.object({
  pumpType: z.string().min(1, { message: "Pump type is required." }),
  customPumpType: z.string().optional(),
  dischargeRate: z.coerce.number().positive({ message: "Must be a positive number." }),
  motorHP: z.coerce.number().positive({ message: "Must be a positive number." }),
  tankHeight: z.coerce.number().positive({ message: "Must be a positive number." }),
  tankBaseArea: z.coerce.number().positive({ message: "Must be a positive number." }),
  distributionNetworkDetails: z.string().optional(),
}).refine(data => {
    if (data.pumpType === 'Other' && !data.customPumpType) {
        return false;
    }
    return true;
}, {
    message: 'Please specify the pump type.',
    path: ['customPumpType'],
});

const pumpCategories = [
    { value: 'Submersible Borewell Pumps', label: 'Submersible Borewell Pumps' },
    { value: 'Open-Well / Shallow Submersible Pumps', label: 'Open-Well / Shallow Submersible' },
    { value: 'Surface Centrifugal Pumps', label: 'Surface Centrifugal (Mono-block etc.)' },
    { value: 'Vertical Turbine Pumps', label: 'Vertical Turbine Pumps (Deep Wells)' },
    { value: 'Jet / Shallow Well Pumps', label: 'Jet / Shallow Well Pumps' },
    { value: 'Mono-block Open-Well Centrifugal Pumps', label: 'Mono-block Open-Well Centrifugal' },
    { value: 'Reciprocating Pumps', label: 'Reciprocating Pumps' },
    { value: 'Other', label: 'Other (Please specify)' },
];

export default function OperatorProfilePage() {
    const { user, firestore } = useFirebase();
    const { toast } = useToast();
    const router = useRouter();
    const { data: operatorProfile, isLoading } = useOperatorProfile(user?.uid);
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const form = useForm<z.infer<typeof profileSchema>>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            pumpType: '',
            customPumpType: '',
            dischargeRate: 0,
            motorHP: 0,
            tankHeight: 0,
            tankBaseArea: 0,
            distributionNetworkDetails: '',
        }
    });

    const watchedPumpType = form.watch('pumpType');

    React.useEffect(() => {
        if (operatorProfile) {
            const isStandardType = pumpCategories.some(p => p.value === operatorProfile.pumpType);
            form.reset({
                pumpType: isStandardType ? operatorProfile.pumpType : 'Other',
                customPumpType: isStandardType ? '' : operatorProfile.pumpType,
                dischargeRate: operatorProfile.dischargeRate || 0,
                motorHP: operatorProfile.motorHP || 0,
                tankHeight: operatorProfile.tankHeight || 0,
                tankBaseArea: operatorProfile.tankBaseArea || 0,
                distributionNetworkDetails: operatorProfile.distributionNetworkDetails || '',
            });
        }
    }, [operatorProfile, form]);


     if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }
    
    const onSubmit = async (values: z.infer<typeof profileSchema>) => {
        if (!user || !firestore) {
             toast({
                variant: 'destructive',
                title: 'Error',
                description: 'User not authenticated or database not available.',
            });
            return;
        }

        setIsSubmitting(true);
        const finalPumpType = values.pumpType === 'Other' ? values.customPumpType : values.pumpType;

        const profileDataToSave: Omit<OperatorProfile, 'uid' | 'name'> = {
            pumpType: finalPumpType,
            dischargeRate: values.dischargeRate,
            motorHP: values.motorHP,
            tankHeight: values.tankHeight,
            tankBaseArea: values.tankBaseArea,
            distributionNetworkDetails: values.distributionNetworkDetails,
        };

        try {
            const profileRef = doc(firestore, 'operatorProfiles', user.uid);
            await setDoc(profileRef, {
                ...profileDataToSave,
                uid: user.uid,
                name: user.displayName || 'Unknown Operator'
            }, { merge: true });

            toast({
                title: 'Profile Updated',
                description: 'Your pump and tank parameters have been saved.',
            });
            router.push('/pump-status');
        } catch (error: any) {
            toast({
                variant: 'destructive',
                title: 'Error Saving Profile',
                description: error.message,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Settings />
                        Operator Infrastructure Profile
                    </CardTitle>
                    <CardDescription>
                        Set pump and tank parameters. These values are crucial for automatic calculation of water production, energy usage, and tank levels.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                <FormField
                                    control={form.control}
                                    name="pumpType"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Pump Category</FormLabel>
                                                <Select onValueChange={field.onChange} value={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select a pump category" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {pumpCategories.map(cat => (
                                                             <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            <FormDescription>Select the category that best fits your pump.</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                {watchedPumpType === 'Other' && (
                                     <FormField
                                        control={form.control}
                                        name="customPumpType"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Specify Pump Type</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="e.g., Kirloskar KDI-528" {...field} />
                                                </FormControl>
                                                <FormDescription>Enter the make and model of your pump.</FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                )}
                                <FormField
                                    control={form.control}
                                    name="dischargeRate"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Pump Discharge Rate</FormLabel>
                                            <FormControl>
                                                <Input type="number" {...field} />
                                            </FormControl>
                                            <FormDescription>The rate at which the pump moves water, in Liters per Minute (LPM).</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="motorHP"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Motor Horsepower (HP)</FormLabel>
                                            <FormControl>
                                                <Input type="number" {...field} />
                                            </FormControl>
                                            <FormDescription>The horsepower of the pump's motor.</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="tankHeight"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Tank Height</FormLabel>
                                            <FormControl>
                                                <Input type="number" {...field} />
                                            </FormControl>
                                            <FormDescription>Total height of the main tank, in meters.</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="tankBaseArea"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Tank Base Area</FormLabel>
                                            <FormControl>
                                                <Input type="number" {...field} />
                                            </FormControl>
                                            <FormDescription>Surface area of the tank's base, in sq. meters.</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <div className="md:col-span-2">
                                     <FormField
                                        control={form.control}
                                        name="distributionNetworkDetails"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Distribution Network Details</FormLabel>
                                                <FormControl>
                                                    <Textarea placeholder="e.g., 3 main distribution lines, 150 household connections..." {...field} />
                                                </FormControl>
                                                <FormDescription>Briefly describe the distribution network.</FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                            <Button type="submit" className="w-full md:w-auto" disabled={isSubmitting || isLoading}>
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Profile
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
