import type { ParkingZone, ParkingStatus } from "../types";

const statusLabel = (status?: ParkingStatus) => {
	switch (status) {
		case "Green":
			return "Likely free";
		case "Yellow":
			return "Medium";
		case "Red":
			return "Likely full";
		default:
			return "Unknown";
	}
};

const statusDotClass = (status?: ParkingStatus) => {
	switch (status) {
		case "Green":
			return "bg-green-500";
		case "Yellow":
			return "bg-yellow-400";
		case "Red":
			return "bg-red-500";
		default:
			return "bg-gray-400";
	}
};

interface ParkingZoneCardProps {
	zone: ParkingZone;
	onReport: (zoneId: string, status: ParkingStatus) => void;
	onSelect?: (zoneId: string) => void;
	selected?: boolean;
}

export function ParkingZoneCard({
	zone,
	onReport,
	onSelect,
	selected,
}: ParkingZoneCardProps) {
	const lastReported =
		zone.lastReported && "toDate" in zone.lastReported
			? zone.lastReported.toDate().toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit",
			  })
			: null;

	return (
		<div
			className={`bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-3 ${
				selected ? "ring-2 ring-indigo-500" : ""
			}`}
		>
			<button
				type="button"
				onClick={() => onSelect?.(zone.id)}
				className="flex items-center justify-between gap-2 w-full text-left"
			>
				<div className="flex-1 min-w-0">
					<p className="text-sm font-semibold text-slate-900 truncate">
						{zone.name}
					</p>
					<p className="text-[11px] text-slate-500 mt-0.5">
						{zone.price || "Price not known"} ·{" "}
						{zone.payment || "Payment info later"}
					</p>
				</div>
				<div className="flex flex-col items-end text-right">
					<div className="flex items-center gap-1">
						<span
							className={`w-2.5 h-2.5 rounded-full ${statusDotClass(
								zone.status
							)}`}
						/>
						<span className="text-[11px] text-slate-700 font-medium">
							{statusLabel(zone.status)}
						</span>
					</div>
					{lastReported && (
						<span className="text-[10px] text-slate-400 mt-0.5">
							Updated: {lastReported}
						</span>
					)}
				</div>
			</button>

			<div className="flex flex-col gap-2">
				<button
					onClick={() =>
						window.open(
							`https://www.google.com/maps/dir/?api=1&destination=${zone.lat},${zone.lng}`,
							"_blank"
						)
					}
					className="w-full h-11 rounded-xl bg-indigo-600 text-white text-sm font-semibold flex items-center justify-center active:scale-[0.98] transition"
				>
					Open in Maps
				</button>

				<div className="grid grid-cols-2 gap-2">
					<button
						onClick={() => onReport(zone.id, "Green")}
						className="h-11 rounded-xl bg-green-500 text-white text-xs font-semibold flex flex-col items-center justify-center active:scale-[0.98] transition"
					>
						<span>Space</span>
						<span className="text-[10px] text-green-100">
							Tap if you see free spots
						</span>
					</button>
					<button
						onClick={() => onReport(zone.id, "Red")}
						className="h-11 rounded-xl bg-red-500 text-white text-xs font-semibold flex flex-col items-center justify-center active:scale-[0.98] transition"
					>
						<span>Full</span>
						<span className="text-[10px] text-red-100">
							Tap if everything is full
						</span>
					</button>
				</div>
			</div>
		</div>
	);
}
