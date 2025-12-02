
import type { LeakageReport } from "@/components/dashboard/leakage-report-list";
import {
  AlertTriangle,
  Droplet,
  PowerOff,
  Gauge,
  Clock,
  Pipeline,
  Waves,
  LucideIcon,
  HelpCircle,
  ShieldQuestion,
  type LucideProps,
  MessageSquare,
  Wrench,
  Lightbulb,
  Trash2,
  CircleSlash,
  Power,
  CircleAlert,
} from 'lucide-react';

export type PumpStatus = {
  id: string;
  location: string;
  status: 'Running' | 'Off' | 'Fault';
  runningSince: string;
  lastLog: string;
  voltage: number;
  current: number;
};

export const pumpStatusData: PumpStatus[] = [
  { id: 'PMP-001', location: 'Main Well', status: 'Running', runningSince: '4h 30m', lastLog: '2 mins ago', voltage: 415, current: 20 },
  { id: 'PMP-002', location: 'River Intake', status: 'Off', runningSince: 'N/A', lastLog: '1 hour ago', voltage: 0, current: 0 },
  { id: 'PMP-003', location: 'Borewell 1', status: 'Running', runningSince: '1h 15m', lastLog: '5 mins ago', voltage: 412, current: 18 },
  { id: 'PMP-004', location: 'Borewell 2', status: 'Fault', runningSince: 'N/A', lastLog: '3 hours ago', voltage: 380, current: 15 },
];

export type AllVillagePumpStatus = {
  villageName: string;
  pumpId: string;
  status: 'Running' | 'Off' | 'Fault';
};

export const allVillagePumpsData: AllVillagePumpStatus[] = [
    { villageName: 'Lepakshi', pumpId: 'PMP-LPK-01', status: 'Running' },
    { villageName: 'Lepakshi', pumpId: 'PMP-LPK-02', status: 'Off' },
    { villageName: 'Kothapatnam', pumpId: 'PMP-KTP-01', status: 'Running' },
    { villageName: 'Kothapatnam', pumpId: 'PMP-KTP-02', status: 'Fault' },
    { villageName: 'Chettipalayam', pumpId: 'PMP-CTP-01', status: 'Off' },
    { villageName: 'Melur', pumpId: 'PMP-MEL-01', status: 'Running' },
];

export type WaterLevel = {
    id: string;
    location: string;
    level: number; // percentage
    capacity: number; // in liters
    lastUpdated: string;
}

export const waterLevelData: WaterLevel[] = [
    { id: 'TNK-01', location: 'Main OHT', level: 75, capacity: 50000, lastUpdated: '10 mins ago' },
    { id: 'TNK-02', location: 'Hamlet 1 OHT', level: 90, capacity: 20000, lastUpdated: '5 mins ago' },
    { id: 'TNK-03', location: 'School Reservoir', level: 40, capacity: 10000, lastUpdated: '1 hour ago' },
];

export type AllVillageWaterLevel = {
    villageName: string;
    tankId: string;
    level: number; // percentage
};

export const allVillageWaterLevelsData: AllVillageWaterLevel[] = [
    { villageName: 'Lepakshi', tankId: 'OHT-LPK-01', level: 85 },
    { villageName: 'Kothapatnam', tankId: 'OHT-KTP-01', level: 60 },
    { villageName: 'Chettipalayam', tankId: 'OHT-CTP-01', level: 95 },
    { villageName: 'Melur', tankId: 'OHT-MEL-01', level: 70 },
    { villageName: 'Kunuthuru', tankId: 'OHT-KNT-01', level: 50 },
];

export type MaintenanceTask = {
    id: string;
    title: string;
    area: string;
    village: string;
    status: 'Todo' | 'In Progress' | 'Done';
    assignedTo: string;
    reportedOn: string;
    priority: 'High' | 'Medium' | 'Low';
}

export const maintenanceTaskData: MaintenanceTask[] = [
    { id: 'MNT-101', title: 'Leakage near school', area: 'Pipeline D4', village: 'Lepakshi', status: 'In Progress', assignedTo: 'Ram Singh', reportedOn: '2024-07-28', priority: 'High' },
    { id: 'MNT-102', title: 'Valve 7 not opening', area: 'Valve Cluster 2', village: 'Lepakshi', status: 'Todo', assignedTo: 'Unassigned', reportedOn: '2024-07-29', priority: 'Medium' },
    { id: 'MNT-103', title: 'Pump 2 abnormal noise', area: 'River Intake', village: 'Kothapatnam', status: 'Todo', assignedTo: 'Sita Devi', reportedOn: '2024-07-29', priority: 'High' },
    { id: 'MNT-104', title: 'Chlorine dosing unit cleaning', area: 'Main OHT', village: 'Kothapatnam', status: 'Done', assignedTo: 'Ram Singh', reportedOn: '2024-07-25', priority: 'Low' },
    { id: 'MNT-105', title: 'Low pressure at public tap', area: 'Chettipalayam Center', village: 'Chettipalayam', status: 'Todo', assignedTo: 'Unassigned', reportedOn: '2024-07-30', priority: 'Medium' },
];

export const weeklySupplyData = [
    { day: 'Mon', hours: 7.5 },
    { day: 'Tue', hours: 8 },
    { day: 'Wed', hours: 7 },
    { day: 'Thu', hours: 8.2 },
    { day: 'Fri', hours: 7.8 },
    { day: 'Sat', hours: 8.5 },
    { day: 'Sun', hours: 8.5 },
];

export const leakageReports: LeakageReport[] = [
  {
    id: 'LEAK-001',
    operatorId: 'OP-01',
    operatorName: 'Ram Singh',
    location: { latitude: 13.8065, longitude: 77.6085 },
    manualLocationDescription: "Near village school",
    leakType: 'Major',
    description: 'Main pipeline to Hamlet B seems to be leaking heavily.',
    mediaUrls: [],
    status: 'Resolved', // Changed to Resolved for verification
    reportedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    repairEndedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'LEAK-002',
    operatorId: 'OP-02',
    operatorName: 'Sita Devi',
    location: { latitude: 13.8015, longitude: 77.616 },
    manualLocationDescription: 'Distribution line, Ward 3',
    leakType: 'Minor',
    description: 'Small but steady drip from the distribution line joint.',
    mediaUrls: [],
    status: 'Approved',
    reportedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    approvedAt: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'LEAK-003',
    operatorId: 'OP-01',
    operatorName: 'Ram Singh',
    location: { latitude: 13.7975, longitude: 77.6125 },
    manualLocationDescription: 'South Colony Tap Stand',
    leakType: 'Burst',
    description: 'Pipe has burst at the public tap stand. Water gushing out.',
    mediaUrls: [],
    status: 'Resolved', // Changed to Resolved for verification
    reportedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    approvedAt: new Date(Date.now() - 3.5 * 60 * 60 * 1000).toISOString(),
    repairStartedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    repairEndedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: 'LEAK-004',
    operatorId: 'OP-02',
    operatorName: 'Sita Devi',
    location: { latitude: 13.8085, longitude: 77.6045 },
    manualLocationDescription: 'Near Main Pump House',
    leakType: 'Minor',
    description: 'Initial report was a false alarm. No leak found.',
    mediaUrls: [],
    status: 'Rejected',
    reportedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    rejectionReason: 'No leak found upon inspection by GP member.',
    rejectedAt: new Date(Date.now() - 1.9 * 24 * 60 * 60 * 1000).toISOString(),
  },
];


export type Alert = {
  id: string;
  type: 'Leakage' | 'Water Quality' | 'Pump Fault';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'Assigned' | 'In Progress' | 'Resolved';
  title: string;
  description: string;
  timestamp: string; // ISO String
  details: Record<string, string | number>;
}

export const alertData: Alert[] = [
    {
      id: 'A-009',
      type: 'Leakage',
      priority: 'High',
      status: 'Open',
      title: 'Major Leakage in Ramapuram',
      description: 'Significant water loss reported on Mount Poonamallee Road.',
      timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      details: {
        "State": "Tamil Nadu",
        "District": "Chennai",
        "Mandal": "Ramapuram",
        "Panchayat": "Ramapuram",
        "Pipeline ID": "RMP-DIST-01",
        "Reported By": "Flow Sensor",
        "Coordinates": "13.034° N, 80.187° E",
      }
    },
    {
      id: 'A-010',
      type: 'Pump Fault',
      priority: 'Medium',
      status: 'Assigned',
      title: 'T. Nagar Pump Overheating',
      description: 'The main pump at Panagal Park is showing high temperature warnings.',
      timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      details: {
        "State": "Tamil Nadu",
        "District": "Chennai",
        "Mandal": "T. Nagar",
        "Panchayat": "T. Nagar",
        "Pump ID": "TNG-PMP-01",
        "Current Temp": "85°C",
        "Threshold": "75°C",
      }
    },
    {
      id: 'A-011',
      type: 'Water Quality',
      priority: 'High',
      status: 'Resolved',
      title: 'High Chlorine in Alwarpet',
      description: 'Chlorine levels at TTK Road are higher than the safe limit.',
      timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      details: {
        "State": "Tamil Nadu",
        "District": "Chennai",
        "Mandal": "Teynampet",
        "Panchayat": "Alwarpet",
        "Parameter": "Chlorine",
        "Value": "1.8 ppm",
        "Safe Limit": "0.5 - 1.5 ppm",
      }
    },
    { 
      id: 'A-007', type: 'Leakage', priority: 'High', status: 'Open',
      title: 'Leak on Kunuthuru East Line', 
      description: 'Leak reported on the East Colony distribution line in Kunuthuru.', 
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      details: {
        "Panchayat": "Kunuthuru",
        "Pipeline ID": "KNT-LAT-E-01",
        "Pipeline Name": "East Colony Laterals",
        "Reported By": "AI System",
        "Coordinates": "14.4175° N, 77.7115° E"
      }
    },
    { 
      id: 'A-008', type: 'Pump Fault', priority: 'Medium', status: 'Open',
      title: 'Kunuthuru Pump Fault', 
      description: 'Borewell Pump 3 in Kunuthuru is reporting intermittent faults.', 
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      details: {
        "Panchayat": "Kunuthuru",
        "Pump ID": "KNT-PMP-01",
        "Fault Details": "Intermittent power loss, voltage drops below 390V.",
        "Status": "Running (with faults)"
      }
    },
    { 
      id: 'A-005', type: 'Leakage', priority: 'High', status: 'Assigned',
      title: 'Leak on Main Feeder', 
      description: 'Leak on main feeder line near Adinarayanappa house.', 
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      details: {
        "Panchayat": "Lepakshi",
        "Pipeline ID": "LPK-MAIN-01",
        "Pipeline Name": "Lepakshi Main Feeder",
        "Reported By": "Villager Call",
        "Coordinates": "13.8065° N, 77.6085° E"
      }
    },
    { 
      id: 'A-006', type: 'Leakage', priority: 'Medium', status: 'Resolved',
      title: 'Leak on Temple Line', 
      description: 'Minor leak on Temple Distribution Line near the community hall.', 
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      details: {
        "Panchayat": "Lepakshi",
        "Pipeline ID": "LPK-DIST-TPL",
        "Pipeline Name": "Temple Road Distribution",
        "Reported By": "VWSC Member",
        "Coordinates": "13.8015° N, 77.616° E"
      }
    },
    { 
      id: 'A-001', type: 'Leakage', priority: 'High', status: 'Resolved',
      title: 'Major Leakage Detected', 
      description: 'Significant water loss from main pipeline to Hamlet B.', 
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      details: {
        "Panchayat": "XYZ Panchayat",
        "Pipeline ID": "pl-dist-a",
        "Pipeline Name": "Hamlet A Distribution",
        "Reported By": "Flow Sensor",
        "Water Loss": "200 liters/hour"
      }
    },
    { 
      id: 'A-002', type: 'Pump Fault', priority: 'Medium', status: 'Resolved',
      title: 'Pump 4 showing fault', 
      description: 'Pump at Borewell 2 is not operational. Voltage is low.', 
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      details: {
        "Pump ID": "PMP-004",
        "Location": "Borewell 2",
        "Fault Details": "Low voltage (380V). Not starting.",
        "Status": "Fault"
      }
    },
    { 
      id: 'A-003', type: 'Water Quality', priority: 'High', status: 'Resolved',
      title: 'High Turbidity at River Intake', 
      description: 'Turbidity at 2.5 NTU, which is above the safe limit.', 
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      details: {
        "Location": "River Intake",
        "Parameter": "Turbidity",
        "Value": "2.5 NTU",
        "Safe Limit": "< 1 NTU",
        "Action": "Increased coagulation dose."
      }
    },
    { 
      id: 'A-004', type: 'Leakage', priority: 'Low', status: 'Resolved',
      title: 'Minor Leakage Reported', 
      description: 'Small leak reported in distribution line, Ward 3.', 
      timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      details: {
        "Panchayat": "XYZ Panchayat",
        "Location": "Ward 3, near community tap",
        "Reported By": "Public User",
        "Estimated Loss": "30 liters/hour"
      }
    },
];

export type SupplyTiming = {
    area: string;
    time: string;
    status: 'Completed' | 'Ongoing' | 'Upcoming';
};
  
export const supplyTimingsData: SupplyTiming[] = [
    { area: 'Hamlet 1, 2', time: '6:00 AM - 8:00 AM', status: 'Completed' },
    { area: 'Hamlet 3, 4', time: '8:30 AM - 10:30 AM', status: 'Ongoing' },
    { area: 'Village Center', time: '5:00 PM - 7:00 PM', status: 'Upcoming' },
];

export interface CommunityUpdate {
  id: string;
  title: string;
  description: string;
  type: 'Emergency' | 'Supply Timings' | 'Maintenance' | 'Completed Works' | 'General';
  status: 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';
  isHighPriority: boolean;
  postedAt: string;
  imageUrl?: string;
  authority: string;
  timeline?: string;
}

export const communityUpdatesData: CommunityUpdate[] = [
  {
    id: 'UPDATE-001',
    title: 'Emergency Shutdown: Main Pipeline Burst',
    description: 'A major burst has occurred on the main supply line near the highway. Water supply will be suspended for all areas until further notice. Repair work is underway.',
    type: 'Emergency',
    status: 'In Progress',
    isHighPriority: true,
    postedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    authority: 'Gram Panchayat Head',
    timeline: 'Estimated repair time: 8-10 hours'
  },
  {
    id: 'UPDATE-002',
    title: 'Scheduled Pump Maintenance',
    description: 'The main pump at the river intake will be offline for scheduled maintenance. Low water pressure may be experienced during this time.',
    type: 'Maintenance',
    status: 'Scheduled',
    isHighPriority: false,
    postedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    authority: 'VWSC Operator',
    timeline: 'Today, 2:00 PM - 4:00 PM'
  },
  {
    id: 'UPDATE-003',
    title: 'Water Tanker Supply for Hamlet 4',
    description: 'Due to ongoing repairs, a water tanker will be available at the Hamlet 4 community hall to provide drinking water.',
    type: 'Supply Timings',
    status: 'In Progress',
    isHighPriority: false,
    postedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    authority: 'Gram Panchayat',
    timeline: 'Available from 11:00 AM onwards'
  },
  {
    id: 'UPDATE-004',
    title: 'Leak Repair Completed at Temple Street',
    description: 'The leakage reported on the Temple Street distribution line has been successfully repaired. Normal supply is restored.',
    type: 'Completed Works',
    status: 'Completed',
    isHighPriority: false,
    postedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    authority: 'VWSC Operator',
    imageUrl: 'https://picsum.photos/seed/repair/600/400'
  },
  {
    id: 'UPDATE-005',
    title: 'Annual Overhead Tank Cleaning',
    description: 'All main overhead tanks (OHTs) will be cleaned tomorrow. Please store sufficient water as there will be no supply in the morning.',
    type: 'Maintenance',
    status: 'Scheduled',
    isHighPriority: false,
    postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    authority: 'Gram Panchayat Head',
    timeline: 'Tomorrow, 8:00 AM - 12:00 PM'
  },
  {
    id: 'UPDATE-006',
    title: 'Rainwater Harvesting Drive',
    description: 'Join us this Sunday for a community drive on setting up rainwater harvesting systems. Experts will be present to guide.',
    type: 'General',
    status: 'Scheduled',
    isHighPriority: false,
    postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    authority: 'Gram Panchayat',
    timeline: 'This Sunday, 10:00 AM at the Panchayat Office'
  }
];

export type PublicIssue = {
  id: string;
  userId: string;
  title: string;
  category: 'Illegal Connection' | 'Leakage' | 'Pipe Burst' | 'Water Quality' | 'Pump Noise' | 'No Water Supply' | 'Streetlight Out' | 'Garbage Overflow' | 'Blocked Drain' | 'Road Damage' | 'Other';
  description: string;
  urgency: 'Low' | 'Medium' | 'High';
  status: 'Pending Review' | 'Approved' | 'Rejected' | 'Assigned' | 'In-Progress' | 'Resolved';
  submittedAt: string; // ISO string
  location: {
    latitude: number;
    longitude: number;
  };
  manualLocation: string;
  mediaUrls: string[];
};

export const publicIssuesData: PublicIssue[] = [
  { id: 'ISSUE-001', userId: 'user123', title: 'Streetlight near temple not working', category: 'Streetlight Out', description: 'The streetlight on the main road near the temple has been off for 3 days.', urgency: 'Medium', status: 'Pending Review', submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), location: { latitude: 13.801, longitude: 77.615 }, manualLocation: 'Near the temple', mediaUrls: [] },
  { id: 'ISSUE-002', userId: 'user456', title: 'Illegal motor on main line', category: 'Illegal Connection', description: 'My neighbour has installed a motor directly on the supply line, affecting our pressure.', urgency: 'High', status: 'Assigned', submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), location: { latitude: 13.803, longitude: 77.611 }, manualLocation: 'House no. 42, Ward 3', mediaUrls: [] },
  { id: 'ISSUE-003', userId: 'user789', title: 'No water supply this morning', category: 'No Water Supply', description: 'We have not received any water today during the scheduled time.', urgency: 'High', status: 'In-Progress', submittedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), location: { latitude: 13.798, longitude: 77.613 }, manualLocation: 'South Colony, House 42', mediaUrls: [] },
  { id: 'ISSUE-004', userId: 'user123', title: 'Garbage not collected', category: 'Garbage Overflow', description: 'The community bin at the end of the street is overflowing.', urgency: 'Medium', status: 'Resolved', submittedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), location: { latitude: 13.800, longitude: 77.610 }, manualLocation: 'End of Mill Street', mediaUrls: [] },
];


export type WaterQualityReport = {
  id: string;
  type: 'Official Test' | 'Citizen Report';
  source: string; // "Lab Test", "Field Test Kit", "User Observation"
  submittedAt: string;
  status: 'Safe' | 'Warning' | 'Unsafe' | 'Pending Review' | 'Action Taken' | 'Resolved';
  parameters?: Record<string, string | number | null>;
  citizenObservation?: {
    category: string;
    description: string;
    mediaUrl?: string;
  }
};

export const waterQualityHistoryData: WaterQualityReport[] = [
  { 
    id: 'WQ-001', 
    type: 'Official Test', 
    source: 'Field Test Kit (Operator)',
    submittedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), 
    status: 'Safe',
    parameters: { pH: 7.4, Turbidity: '0.8 NTU', 'Residual Chlorine': '0.5 ppm' }
  },
  {
    id: 'WQ-002',
    type: 'Citizen Report',
    source: 'Citizen (user-abc)',
    submittedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    status: 'Pending Review',
    citizenObservation: {
      category: 'Unusual Colour',
      description: 'The water from my tap looks slightly yellow this morning.'
    }
  },
   {
    id: 'WQ-003',
    type: 'Official Test',
    source: 'District Lab',
    submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Safe',
    parameters: { pH: 7.6, Hardness: '180 mg/L', TDS: '210 mg/L', Iron: '0.1 mg/L', Fluoride: '0.8 mg/L' }
  },
  {
    id: 'WQ-004',
    type: 'Citizen Report',
    source: 'Citizen (user-xyz)',
    submittedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Resolved',
    citizenObservation: {
      category: 'Foul Smell',
      description: 'There was a strong bleach-like smell yesterday. It seems okay now.'
    }
  }
];
