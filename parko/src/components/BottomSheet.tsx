import type { ParkingZone, ParkingStatus } from "../types";
import { ParkingZoneCard } from "./ParkingZoneCard";

interface BottomSheetProps {
	zones: ParkingZone[];
	loading: boolean;
	onReport: (zoneId: string, status: ParkingStatus) => void;
	onSelectZone: (zoneId: string) => void;
	selectedZoneId?: string | null;
}

export function BottomSheet({
	zones,
	loading,
	onReport,
	onSelectZone,
	selectedZoneId,
}: BottomSheetProps) {
	return (
		<div className="absolute bottom-0 left-0 right-0 z-20">
			<div className="mx-2 mb-2 rounded-t-3xl bg-white/95 backdrop-blur shadow-2xl">
				<div className="pt-2 flex justify-center">
					<div className="w-10 h-1.5 rounded-full bg-slate-200" />
				</div>

				<div className="px-4 pt-2 pb-3 border-b border-slate-100 flex items-center justify-between">
					<div>
						<p className="text-xs font-semibold text-slate-800">
							Parking nearby
						</p>
						<p className="text-[11px] text-slate-400">
							Tap “Space” or “Full” to help others
						</p>
					</div>
					<div className="flex items-center gap-2 text-[10px] text-slate-500">
						<span className="flex items-center gap-1">
							<span className="w-2 h-2 rounded-full bg-green-500" /> Free
						</span>
						<span className="flex items-center gap-1">
							<span className="w-2 h-2 rounded-full bg-red-500" /> Full
						</span>
					</div>
				</div>

				<div className="max-h-80 overflow-y-auto px-3 pb-3 pt-2 space-y-2">
					{loading ? (
						<div className="text-center text-xs text-slate-500 py-4">
							Loading spots…
						</div>
					) : zones.length === 0 ? (
						<div className="text-center text-xs text-slate-500 py-4">
							No parking spots yet.
						</div>
					) : (
						zones.map((zone) => (
							<ParkingZoneCard
								key={zone.id}
								zone={zone}
								onReport={onReport}
								onSelect={onSelectZone}
								selected={selectedZoneId === zone.id}
							/>
						))
					)}
				</div>
			</div>
		</div>
	);
}
