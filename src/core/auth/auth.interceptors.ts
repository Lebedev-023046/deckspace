import { httpClient } from "@/shared/api/http-client";
import { ROUTES } from "@/shared/routes";
import { isAxiosError, type InternalAxiosRequestConfig } from "axios";
import type { AuthDTO } from "./repository/auth-response.types";
import type { User } from "./session/session.types";

interface RetryableRequest extends InternalAxiosRequestConfig {
	_retry?: boolean;
}

interface AuthInterceptorProps {
	navigate: (to: string) => void;
	getToken: () => string | null;
	setSession: ({ token, user }: { token: string; user: User }) => void;
	refresh: () => Promise<AuthDTO>;
	logout: () => Promise<void>;
}

let refreshPromise: Promise<AuthDTO> | null = null;

export const setupInterceptors = ({
	navigate,
	getToken,
	setSession,
	refresh,
	logout,
}: AuthInterceptorProps) => {
	httpClient.interceptors.request.use((config) => {
		const token = getToken();
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	});

	httpClient.interceptors.response.use(
		(response) => response,
		async (error) => {
			if (!isAxiosError(error) || !error.config) {
				return Promise.reject(error);
			}

			const originalRequest = error.config as RetryableRequest;

			if (
				error.response?.status !== 401 ||
				originalRequest._retry ||
				originalRequest.skipAuthRefresh
			) {
				return Promise.reject(error);
			}

			originalRequest._retry = true;

			try {
				if (!refreshPromise) {
					refreshPromise = refresh();
				}

				const { token, user } = await refreshPromise;
				setSession({ token, user });
				return httpClient(originalRequest);
			} catch {
				await logout();
				navigate(ROUTES.AUTH.SIGN_IN.path);
				return Promise.reject(error);
			} finally {
				refreshPromise = null;
			}
		},
	);
};
