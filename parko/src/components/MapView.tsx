import { useEffect } from "react";
import {
	MapContainer as RLMapContainer,
	TileLayer as RLTileLayer,
	CircleMarker as RLCircleMarker,
	useMap,
} from "react-leaflet";
import type { ParkingZone, ParkingStatus } from "../types";

// Cast to any to avoid fighting mismatched react-leaflet typings
const MapContainer = RLMapContainer as any;
const TileLayer = RLTileLayer as any;
const CircleMarker = RLCircleMarker as any;

interface MapViewProps {
	zones: ParkingZone[];
	selectedZoneId?: string | null;
}

const statusColor = (status?: ParkingStatus) => {
	switch (status) {
		case "Green":
			return "#22c55e"; // green-500
		case "Yellow":
			return "#eab308"; // yellow-500
		case "Red":
			return "#ef4444"; // red-500
		default:
			return "#6b7280"; // gray-500
	}
};

function FitToZones({ zones }: { zones: ParkingZone[] }) {
	const map = useMap();

	useEffect(() => {
		if (!zones.length) {
			map.setView([41.3161, 19.4516], 14);
			return;
		}

		const latitudes = zones.map((z) => z.lat);
		const longitudes = zones.map((z) => z.lng);

		const minLat = Math.min(...latitudes);
		const maxLat = Math.max(...latitudes);
		const minLng = Math.min(...longitudes);
		const maxLng = Math.max(...longitudes);

		map.fitBounds(
			[
				[minLat, minLng],
				[maxLat, maxLng],
			],
			{ padding: [40, 40] }
		);
	}, [zones, map]);

	return null;
}

export function MapView({ zones, selectedZoneId }: MapViewProps) {
	return (
		<div className="absolute inset-0 z-0">
			<MapContainer
				className="w-full h-full"
				center={[41.3161, 19.4516]}
				zoom={14}
				scrollWheelZoom={true}
			>
				<TileLayer
					attribution="&copy; OpenStreetMap contributors"
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				/>

				<FitToZones zones={zones} />

				{zones.map((zone) => (
					<CircleMarker
						key={zone.id}
						center={[zone.lat, zone.lng]}
						radius={selectedZoneId === zone.id ? 10 : 7}
						pathOptions={{
							color: statusColor(zone.status),
							fillColor: statusColor(zone.status),
							fillOpacity: 0.9,
							weight: 2,
						}}
					/>
				))}
			</MapContainer>
		</div>
	);
}
