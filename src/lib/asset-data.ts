export interface Asset {
  asset_id: string;
  asset_type: 'Pump' | 'Motor' | 'Pipeline' | 'Valve' | 'Overhead Tank' | 'Storage Tank' | 'Borewell' | 'Flow Meter' | 'Treatment Unit' | 'Chlorination Unit' | 'Distribution Line' | 'Source';
  asset_name: string;
  location: {
    village: string;
    ward?: string;
    gps_lat?: number;
    gps_long?: number;
  };
  installation_date: string;
  last_service_date?: string;
  condition: 'Good' | 'Average' | 'Poor';
  operational_status: 'Working' | 'Not Working' | 'Intermittent';
  is_active: boolean;
}

export const assetData: Asset[] = [
    {
        asset_id: 'ASSET-PMP-01',
        asset_name: 'Main Borewell Pump',
        asset_type: 'Pump',
        location: { village: 'Lepakshi' },
        installation_date: '2022-05-10',
        condition: 'Good',
        operational_status: 'Working',
        is_active: true,
    },
    {
        asset_id: 'ASSET-OHT-01',
        asset_name: 'Lepakshi OHT',
        asset_type: 'Overhead Tank',
        location: { village: 'Lepakshi' },
        installation_date: '2022-04-15',
        condition: 'Good',
        operational_status: 'Working',
        is_active: true,
    },
    {
        asset_id: 'ASSET-VLV-05',
        asset_name: 'Kothapatnam Main Valve',
        asset_type: 'Valve',
        location: { village: 'Kothapatnam' },
        installation_date: '2021-11-20',
        condition: 'Average',
        operational_status: 'Working',
        is_active: true,
    },
     {
        asset_id: 'ASSET-PMP-02',
        asset_name: 'Coastal Pump Station',
        asset_type: 'Pump',
        location: { village: 'Kothapatnam' },
        installation_date: '2021-12-01',
        condition: 'Poor',
        operational_status: 'Not Working',
        is_active: false,
    },
     {
        asset_id: 'ASSET-BWL-03',
        asset_name: 'Chettipalayam Borewell 1',
        asset_type: 'Borewell',
        location: { village: 'Chettipalayam' },
        installation_date: '2023-02-28',
        condition: 'Good',
        operational_status: 'Working',
        is_active: true,
    },
];
