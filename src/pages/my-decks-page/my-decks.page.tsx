import { DecksManagemenFeture } from "@/features/decks-management/decks-management.entry";
import { ErrorBoundary } from "react-error-boundary";
import { DecksManagementErrorPage } from "./my-decks.error-page";

export function MyDecksPage() {
	return (
		<ErrorBoundary fallback={<DecksManagementErrorPage />}>
			<DecksManagemenFeture />
		</ErrorBoundary>
	);
}
