interface HeaderProps {
	userId?: string | null;
	statusMessage: string;
}

export function Header({ statusMessage }: HeaderProps) {
	return (
		<header className="bg-white rounded-2xl p-4 shadow-sm">
			<h1 className="text-2xl font-extrabold text-indigo-700 tracking-tight">
				Parko Durrës
			</h1>
			<p className="text-xs text-slate-500 mt-1">
				See free spots. Help others with one tap.
			</p>
			<p className="text-[11px] text-slate-400 mt-2">{statusMessage}</p>
		</header>
	);
}
