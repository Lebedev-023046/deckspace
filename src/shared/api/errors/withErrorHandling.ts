import { toastService } from "@/shared/service/toast.service";
import { getErrorMessage } from "./getErrorMessage";

export async function withErrorHandling<T>(
	promise: () => Promise<T>,
): Promise<T> {
	try {
		return await promise();
	} catch (error) {
		const errorMessage = getErrorMessage(error);
		toastService.showError(errorMessage);
		throw error;
	}
}
