import { Skeleton } from "@/shared/ui/base-components/skeleton";

export function DeckCardLoading() {
	return (
		<div className="flex flex-col h-full gap-2 rounded-2xl overflow-hidden p-4 border bg-accent">
			<div className="w-full overflow-hidden rounded-xl">
				<Skeleton className="w-full h-45 object-cover max-h-55" />
			</div>

			<div className="flex flex-col flex-1 gap-4 mt-2">
				<Skeleton className="text-2xl h-6 w-full" />
				<Skeleton className="h-6 w-3/4" />
				<div className="flex gap-2 flex-wrap">
					<Skeleton className="h-5 w-1/2" />
				</div>
				<div className="flex flex-col gap-2">
					<div className="flex justify-between gap-4">
						<Skeleton className="h-5 w-3/4" />
						<Skeleton className="h-5 w-1/4" />
					</div>

					<div className="flex justify-between gap-4 w-full mt-auto">
						<Skeleton className="h-5 w-3/5" />
						<div className="flex gap-2 w-2/5">
							<Skeleton className="h-5 w-1/3" />
							<Skeleton className="h-5 w-1/3" />
							<Skeleton className="h-5 w-1/3" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
