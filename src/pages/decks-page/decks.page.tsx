import { DecksManagemenFeture } from "@/features/decks-management/decks-management.entry";
import { ErrorBoundary } from "react-error-boundary";
import { DecksManagementErrorPage } from "./decks.error-page";

export function DecksPage() {
	return (
		<ErrorBoundary fallback={<DecksManagementErrorPage />}>
			<DecksManagemenFeture />
		</ErrorBoundary>
	);
}
