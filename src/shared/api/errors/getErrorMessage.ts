import type { components } from "@/shared/dto/dtos";
import axios, { AxiosError } from "axios";

type ApiErrorResponse = Partial<components["schemas"]["ErrorResponseDto"]> & {
	error?: string;
	errors?: Record<string, string[]>;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === "object" && value !== null;

const getFirstFieldError = (details: unknown): string | undefined => {
	if (!isRecord(details) || !isRecord(details.fieldErrors)) return undefined;

	for (const value of Object.values(details.fieldErrors)) {
		if (Array.isArray(value) && typeof value[0] === "string") {
			return value[0];
		}

		if (typeof value === "string") return value;
	}
};

export function getErrorMessage(error: unknown): string {
	if (axios.isAxiosError(error)) {
		const axiosError = error as AxiosError<ApiErrorResponse>;

		if (axiosError.response) {
			const data = axiosError.response.data;

			const fieldError = getFirstFieldError(data?.details);
			if (fieldError) return fieldError;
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
