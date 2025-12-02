export interface Operator {
    id: string;
    name: string;
    contactNumber: string;
    email?: string;
    role: 'Pump Operator' | 'Field Technician' | 'VWSC Member';
    assignedVillage: string;
    status: 'Active' | 'Inactive';
    completedTasks: number;
    pendingTasks: number;
}

export const operatorData: Operator[] = [
    {
        id: 'OP-01',
        name: 'Ram Singh',
        contactNumber: '+91 98765 43210',
        email: 'ram.singh@example.com',
        role: 'Pump Operator',
        assignedVillage: 'Lepakshi',
        status: 'Active',
        completedTasks: 15,
        pendingTasks: 3,
    },
    {
        id: 'OP-02',
        name: 'Sita Devi',
        contactNumber: '+91 98765 43211',
        email: 'sita.devi@example.com',
        role: 'Field Technician',
        assignedVillage: 'Kothapatnam',
        status: 'Active',
        completedTasks: 12,
        pendingTasks: 1,
    },
    {
        id: 'OP-03',
        name: 'Arjun Kumar',
        contactNumber: '+91 98765 43212',
        role: 'VWSC Member',
        assignedVillage: 'Chettipalayam',
        status: 'Inactive',
        completedTasks: 25,
        pendingTasks: 0,
    },
     {
        id: 'OP-04',
        name: 'Lakshmi Priya',
        contactNumber: '+91 98765 43213',
        email: 'lakshmi.priya@example.com',
        role: 'Pump Operator',
        assignedVillage: 'Melur',
        status: 'Active',
        completedTasks: 8,
        pendingTasks: 5,
    },
];

    
