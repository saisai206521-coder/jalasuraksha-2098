'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Search } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { assetData, Asset } from '@/lib/asset-data';
import { AssetCard } from '@/components/dashboard/asset-card';

export default function AssetDirectoryPage() {
    const [assets, setAssets] = React.useState<Asset[]>(assetData);
    const [searchTerm, setSearchTerm] = React.useState('');

    const handleDeactivate = (assetId: string) => {
        setAssets(prevAssets => 
            prevAssets.map(asset => 
                asset.asset_id === assetId ? { ...asset, is_active: false, operational_status: 'Not Working' } : asset
            )
        );
    };
    
    // This is a placeholder for when we have a real form submission that adds to a central state/DB
    // In a real app, this would be handled via a state management library or by re-fetching data.
    const handleAddAsset = (newAsset: Asset) => {
        setAssets(prevAssets => [newAsset, ...prevAssets]);
    };

    const filteredAssets = assets.filter(op => 
        op.asset_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        op.location.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
        op.asset_type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Asset Directory</CardTitle>
                        <CardDescription>Add, view, and manage all physical assets in your Gram Panchayat.</CardDescription>
                    </div>
                     <Link href="/asset-directory/edit/new">
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add New Asset
                        </Button>
                    </Link>
                </CardHeader>
                <CardContent>
                    <div className="relative mb-4">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search by name, village, or type..." 
                            className="pl-8"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-6">
                {filteredAssets.map(asset => (
                    <AssetCard key={asset.asset_id} asset={asset} onDeactivate={handleDeactivate} />
                ))}
            </div>

            {filteredAssets.length === 0 && (
                <div className="text-center text-muted-foreground mt-8">
                    <p>No assets found for "{searchTerm}".</p>
                </div>
            )}
        </div>
    );
}
