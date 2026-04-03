import { toast } from "sonner";
import type { ToastServiceTypes } from "./toast.types";

export class ToastService implements ToastServiceTypes {
	showSuccess(message: string): void {
		toast.success(message);
	}

	showError(message: string): void {
		toast.error(message);
	}

	showInfo(message: string): void {
		toast.info(message);
	}

	showWarning(message: string): void {
		toast.warning(message);
	}
}

export const toastService = new ToastService();
