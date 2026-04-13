import { Alert, AlertTitle } from "@/shared/ui/base-components/alert";
import { AlertCircleIcon } from "lucide-react";

type ErrorAlertProps = {
	errorMessage?: string;
};

export const ErrorAlert = ({ errorMessage }: ErrorAlertProps) => {
	console.log(errorMessage);

	return (
		<Alert variant="destructive">
			<AlertCircleIcon />
			<AlertTitle>{errorMessage || "Произошла ошибка"}</AlertTitle>
		</Alert>
	);
};
