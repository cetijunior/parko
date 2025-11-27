export type ParkingStatus = "Green" | "Yellow" | "Red" | "Unknown";

export type ParkingKind =
	| "paid_lot"
	| "paid_garage"
	| "street_free"
	| "private";

export interface ParkingZone {
	id: string;
	name: string;
	lat: number;
	lng: number;
	capacity?: number;
	price?: string;
	payment?: string;
	status?: ParkingStatus;
	kind?: ParkingKind;
	lastReported?: any; // Firestore Timestamp (lazy typed to keep it simple)
}
