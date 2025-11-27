import { initializeApp } from "firebase/app";
import {
	getAuth,
	signInAnonymously,
	onAuthStateChanged,
	type User,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
	apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string,
	authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string,
	projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string,
	storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string,
	messagingSenderId: import.meta.env
		.VITE_FIREBASE_MESSAGING_SENDER_ID as string,
	appId: import.meta.env.VITE_FIREBASE_APP_ID as string,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const artifactAppId =
	(import.meta.env.VITE_APP_ARTIFACT_ID as string) || "durres-park-finder";

/**
 * Ensure we have an anonymous user and resolve once ready.
 */
export function ensureAnonAuth(): Promise<User> {
	return new Promise((resolve, reject) => {
		const unsub = onAuthStateChanged(
			auth,
			async (user) => {
				if (user) {
					unsub();
					resolve(user);
				} else {
					try {
						const cred = await signInAnonymously(auth);
						unsub();
						resolve(cred.user);
					} catch (err) {
						unsub();
						reject(err);
					}
				}
			},
			(err) => {
				unsub();
				reject(err);
			}
		);
	});
}
