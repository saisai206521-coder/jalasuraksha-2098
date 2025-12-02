'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Archive, Power, Waves, Settings, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import Link from 'next/link';
import type { Asset } from '@/lib/asset-data';
import { Separator } from '../ui/separator';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

const assetIcons = {
    'Pump': Power,
    'Overhead Tank': Waves,
    'Valve': Settings,
    'Borewell': Settings,
    'Pipeline': Info,
    'Motor': Settings,
    'Storage Tank': Waves,
    'Flow Meter': Info,
    'Treatment Unit': Info,
    'Chlorination Unit': Info,
    'Distribution Line': Info,
    'Source': Info,
} as const;

export function AssetCard({ asset, onDeactivate }: { asset: Asset, onDeactivate: (assetId: string) => void }) {
    const Icon = assetIcons[asset.asset_type as keyof typeof assetIcons] || Info;
    const { toast } = useToast();

    const handleDeactivateClick = () => {
        onDeactivate(asset.asset_id);
        toast({
            title: 'Asset Deactivated',
            description: `${asset.asset_name} has been marked as inactive.`,
        });
    };

    const getStatusVariant = (status: string): 'secondary' | 'destructive' | 'default' => {
        if (status === 'Working') return 'secondary';
        if (status === 'Not Working') return 'destructive';
        return 'default';
    }

    const getConditionVariant = (condition: string): 'secondary' | 'destructive' | 'default' => {
        if (condition === 'Good') return 'secondary';
        if (condition === 'Poor') return 'destructive';
        return 'default';
    }

    return (
        <Card className="flex flex-col">
            <CardHeader>
                <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-primary" />
                        <div>
                            <CardTitle className="text-lg">{asset.asset_name}</CardTitle>
                            <CardDescription>{asset.asset_type} in {asset.location.village}</CardDescription>
                        </div>
                    </div>
                     <Badge variant={asset.is_active ? 'secondary' : 'outline'}>
                        {asset.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-3">
                 <div className="text-sm text-muted-foreground flex items-center justify-between">
                    <span className="font-medium">Status:</span>
                    <Badge variant={getStatusVariant(asset.operational_status)}>{asset.operational_status}</Badge>
                </div>
                 <div className="text-sm text-muted-foreground flex items-center justify-between">
                    <span className="font-medium">Condition:</span>
                    <Badge variant={getConditionVariant(asset.condition)}>{asset.condition}</Badge>
                </div>
                <div className="text-sm text-muted-foreground">
                    <span className="font-medium">Installed:</span> {format(new Date(asset.installation_date), 'dd MMM yyyy')}
                </div>
            </CardContent>
            <CardFooter className="p-0">
                <Separator />
                <div className="flex w-full p-2 justify-end gap-2">
                     <Link href={`/asset-directory/edit/${asset.asset_id}`}>
                        <Button variant="outline" size="sm"><Edit className="mr-2 h-4 w-4" /> Edit</Button>
                    </Link>

                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="sm" disabled={!asset.is_active}><Archive className="mr-2 h-4 w-4" /> Deactivate</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure you want to deactivate {asset.asset_name}?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will mark the asset as inactive and remove it from active operational lists. This action can be undone later.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={handleDeactivateClick}>Deactivate</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardFooter>
        </Card>
    );
}
