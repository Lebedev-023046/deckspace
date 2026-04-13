import axios, { AxiosError } from "axios";

type ApiErrorResponse = {
	message?: string;
	error?: string;
	errors?: Record<string, string[]>;
};

export function getErrorMessage(error: unknown): string {
	if (axios.isAxiosError(error)) {
		const axiosError = error as AxiosError<ApiErrorResponse>;

		if (axiosError.response) {
			const data = axiosError.response.data;

			if (data?.message) return data.message;
			if (data?.error) return data.error;

			if (data?.errors) {
				const firstKey = Object.keys(data.errors)[0];
				return data.errors[firstKey]?.[0] ?? "Validation error";
			}

			return `Request failed with status ${axiosError.response.status}`;
		}

		if (axiosError.request) {
			return "Network error. Check your connection.";
		}

		return axiosError.message;
	}

	if (error instanceof Error) {
		return error.message;
	}

	return "Something went wrong";
}
