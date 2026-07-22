import { API_BASE_URL } from "./http-client";

export function resolveApiAssetUrl(path: string): string {
	if (!path.startsWith("/uploads/")) return path;

	try {
		return new URL(path, API_BASE_URL).toString();
	} catch {
		return path;
	}
}
