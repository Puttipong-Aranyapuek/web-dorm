export interface Person {
    id: number;
    name: string;
    room: string;
}

export interface Info {
    totalRooms: number;
    occupiedRooms: number;
    revenue: number;
}

export interface Room {
    id: number;
    roomNumber: string;
    floor: number;
    type: string;        // e.g. "Single", "Double", "Suite"
    rate: number;        // monthly rate
    status: "available" | "occupied" | "maintenance";
    tenant?: string;
}

export interface MaintenanceRequest {
    id: number;
    roomNumber: string;
    reportedBy: string;
    issue: string;
    status: "pending" | "in_progress" | "completed";
    createdAt: string;
}

export interface ContactInfo {
    phone: string;
    email: string;
    lineId: string;
    address: string;
    officeHours: string;
}