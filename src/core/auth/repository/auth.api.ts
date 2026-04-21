import {
	httpClient,
	type ApiResponse,
	type RequestConfig,
} from "@/shared/api/http-client";
import type { LoginPayload, RegisterPayload } from "./auth-payload.types";
import type { AuthRepository } from "./auth-repository.types";
import type { AuthDTO } from "./auth-response.types";

export class AuthApi implements AuthRepository {
	register(
		requestConfig: RequestConfig<RegisterPayload>,
	): ApiResponse<AuthDTO> {
		return httpClient.post("/auth/signup", requestConfig.params, {
			withCredentials: true,
			skipAuthRefresh: true,
			...requestConfig.config,
		});
	}

	login(requestConfig: RequestConfig<LoginPayload>): ApiResponse<AuthDTO> {
		return httpClient.post("/auth/signin", requestConfig.params, {
			withCredentials: true,
			skipAuthRefresh: true,
			...requestConfig.config,
		});
	}

	refresh(requestConfig?: RequestConfig): ApiResponse<AuthDTO> {
		return httpClient.post("/auth/refresh", undefined, {
			withCredentials: true,
			skipAuthRefresh: true,
			...requestConfig?.config,
		});
	}

	logout(): Promise<void> {
		return httpClient.post("/auth/logout", undefined, {
			withCredentials: true,
			skipAuthRefresh: true,
		});
	}
}

export const authApi = new AuthApi();
