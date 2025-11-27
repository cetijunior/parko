interface SearchBarProps {
	statusMessage: string;
}

export function SearchBar({ statusMessage }: SearchBarProps) {
	return (
		<div className="w-full max-w-md">
			<div className="bg-white rounded-full shadow-md flex items-center px-3 py-2">
				<div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center mr-2">
					<span className="w-2 h-2 rounded-full bg-indigo-500" />
				</div>
				<input
					type="text"
					placeholder="Search parking or address"
					className="flex-1 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 outline-none"
				/>
				<div className="ml-2 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
					<div className="w-3 h-3 border border-slate-500 border-t-0 border-l-0 rotate-45" />
				</div>
			</div>
			<p className="mt-1 text-[11px] text-slate-300 truncate">
				{statusMessage}
			</p>
		</div>
	);
}
