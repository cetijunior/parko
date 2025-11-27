import type { ReactNode } from "react";

interface ModalProps {
	open: boolean;
	title?: string;
	message?: string;
	onClose: () => void;
	children?: ReactNode;
}

export function ModalRoot({
	open,
	title,
	message,
	onClose,
	children,
}: ModalProps) {
	if (!open) return null;

	return (
		<div className="fixed inset-0 bg-black/40 flex items-end justify-center px-4 pb-8 z-50">
			<div className="bg-white rounded-2xl p-4 w-full max-w-sm shadow-xl">
				{title && (
					<h3 className="text-sm font-semibold text-slate-900 mb-1">{title}</h3>
				)}
				{message && <p className="text-xs text-slate-600 mb-3">{message}</p>}
				{children}
				{!children && (
					<button
						onClick={onClose}
						className="w-full h-10 rounded-xl bg-indigo-600 text-white text-sm font-semibold active:scale-[0.98] transition"
					>
						OK
					</button>
				)}
			</div>
		</div>
	);
}
