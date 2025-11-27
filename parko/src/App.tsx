import { useEffect, useState } from "react";
import {
	collection,
	query,
	onSnapshot,
	doc,
	setDoc,
	getDocs,
	addDoc,
	serverTimestamp,
} from "firebase/firestore";
import { db, ensureAnonAuth, artifactAppId } from "./firebase";
import type { ParkingZone, ParkingStatus } from "./types";
import { ModalRoot } from "./components/ModalRoot";
import { MapView } from "./components/MapView";
import { SearchBar } from "./components/SearchBar";
import { BottomSheet } from "./components/BottomSheet";

const ZONES_PATH = `artifacts/${artifactAppId}/public/data/parking_zones`;
const REPORTS_PATH = `artifacts/${artifactAppId}/public/data/parking_reports`;

// Realistic starter zones in Durrës (paid + roadside)
const SEED_ZONES: ParkingZone[] = [
	{
		id: "flagship_parking_surface",
		name: "Flagship Parking (Surface)",
		lat: 41.316108,
		lng: 19.4516138,
		kind: "paid_lot",
		price: "Paid parking",
		payment: "On-site / machine",
		status: "Green",
	},
	{
		id: "flagship_parking_garage",
		name: "Flagship Parking Garage",
		lat: 41.316073,
		lng: 19.4512587,
		kind: "paid_garage",
		price: "Paid (covered)",
		payment: "On-site / machine",
		status: "Green",
	},
	{
		id: "durres_beach_promenade",
		name: "Durrës Beach Promenade Parking",
		lat: 41.3245904,
		lng: 19.4564686,
		kind: "paid_lot",
		price: "Seasonal paid / mixed",
		payment: "Attendant / local rules",
		status: "Yellow",
	},
	{
		id: "currila_roadside_free",
		name: "Currila Roadside Parking (Free)",
		lat: 41.3155,
		lng: 19.4331,
		kind: "street_free",
		price: "Free roadside",
		payment: "—",
		status: "Green",
	},
	{
		id: "plazhi_currila_private",
		name: "Plazhi Currila Private Parking",
		lat: 41.319245,
		lng: 19.431565,
		kind: "private",
		price: "Private / customers",
		payment: "Hotel / bar",
		status: "Yellow",
	},
	{
		id: "vollga_taulantia_street",
		name: "Vollga / Rruga Taulantia Street Parking",
		lat: 41.312,
		lng: 19.446,
		kind: "street_free",
		price: "Mostly free / check signs",
		payment: "—",
		status: "Yellow",
	},
];

async function seedZonesIfEmpty() {
	const colRef = collection(db, ZONES_PATH);
	const snap = await getDocs(colRef);
	if (!snap.empty) return;

	for (const zone of SEED_ZONES) {
		await setDoc(doc(db, ZONES_PATH, zone.id), zone);
	}
}

function App() {
	const [zones, setZones] = useState<ParkingZone[]>([]);
	const [userId, setUserId] = useState<string | null>(null);
	const [statusMessage, setStatusMessage] = useState("Starting…");
	const [loading, setLoading] = useState(true);

	const [modalOpen, setModalOpen] = useState(false);
	const [modalTitle, setModalTitle] = useState<string>();
	const [modalMessage, setModalMessage] = useState<string>();

	const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);

	useEffect(() => {
		let unsub: (() => void) | undefined;

		(async () => {
			try {
				const user = await ensureAnonAuth();
				setUserId(user.uid);
				setStatusMessage(`Signed in anonymously: ${user.uid.substring(0, 6)}…`);

				await seedZonesIfEmpty();

				const colRef = collection(db, ZONES_PATH);
				const q = query(colRef);

				unsub = onSnapshot(
					q,
					(snap) => {
						const list: ParkingZone[] = [];
						snap.forEach((docSnap) => {
							list.push({
								id: docSnap.id,
								...(docSnap.data() as Omit<ParkingZone, "id">),
							});
						});
						setZones(list);
						setLoading(false);
					},
					(err) => {
						console.error("Error loading parking zones", err);
						setStatusMessage("Error loading parking data");
						setLoading(false);
					}
				);
			} catch (err: any) {
				console.error(err);
				setStatusMessage(`Init error: ${err?.message ?? "unknown"}`);
				setLoading(false);
			}
		})();

		return () => {
			if (unsub) unsub();
		};
	}, []);

	const showModal = (title: string, message: string) => {
		setModalTitle(title);
		setModalMessage(message);
		setModalOpen(true);
	};

	const handleReport = async (zoneId: string, status: ParkingStatus) => {
		if (!userId) {
			showModal(
				"Please wait",
				"We’re still signing you in. Try again in a moment."
			);
			return;
		}

		try {
			await addDoc(collection(db, REPORTS_PATH), {
				zoneId,
				status,
				reporterId: userId,
				reportedAt: serverTimestamp(),
			});

			await setDoc(
				doc(db, ZONES_PATH, zoneId),
				{
					status,
					lastReported: serverTimestamp(),
				},
				{ merge: true }
			);

			showModal("Thanks!", `You reported this spot as "${status}".`);
		} catch (err) {
			console.error(err);
			showModal("Error", "Could not send report. Please try again.");
		}
	};

	const handleSelectZone = (zoneId: string) => {
		setSelectedZoneId(zoneId);
	};

	return (
		<div className="h-screen w-screen bg-black flex items-center justify-center">
			<ModalRoot
				open={modalOpen}
				title={modalTitle}
				message={modalMessage}
				onClose={() => setModalOpen(false)}
			/>

			{/* Phone frame */}
			<div className="relative w-full max-w-md h-full bg-slate-900 overflow-hidden">
				{/* Map background */}
				<MapView zones={zones} selectedZoneId={selectedZoneId} />

				{/* Top search bar */}
				<div className="absolute top-3 left-0 right-0 flex justify-center px-3 z-20">
					<SearchBar statusMessage={statusMessage} />
				</div>

				{/* Floating action button (locate me) */}
				<button
					onClick={() =>
						showModal(
							"Coming soon",
							"This will center the map on your GPS location and highlight nearby parking."
						)
					}
					className="absolute bottom-28 right-4 z-20 h-12 w-12 rounded-full bg-white shadow-lg flex items-center justify-center active:scale-[0.96] transition"
				>
					<span className="relative flex items-center justify-center">
						<span className="w-6 h-6 rounded-full border border-slate-400" />
						<span className="absolute w-1.5 h-1.5 rounded-full bg-indigo-600" />
					</span>
				</button>

				{/* Bottom sheet with list */}
				<BottomSheet
					zones={zones}
					loading={loading}
					onReport={handleReport}
					onSelectZone={handleSelectZone}
					selectedZoneId={selectedZoneId}
				/>
			</div>
		</div>
	);
}

export default App;
