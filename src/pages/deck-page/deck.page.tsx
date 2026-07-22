import { ErrorBoundary } from "react-error-boundary";
import { useParams } from "react-router-dom";

export function DeckPage() {
	const { id } = useParams<"id">();

	return (
		<ErrorBoundary fallback={<div>Something went wrong</div>}>
			Deck id: {id}
		</ErrorBoundary>
	);
}
