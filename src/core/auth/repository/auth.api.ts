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
		return httpClient.post(
			"/auth/signup",
			requestConfig.params,
			requestConfig.config,
		);
	}

	login(requestConfig: RequestConfig<LoginPayload>): ApiResponse<AuthDTO> {
		return httpClient.post(
			"/auth/signin",
			requestConfig.params,
			requestConfig.config,
		);
	}

	refresh(requestConfig?: RequestConfig): ApiResponse<string> {
		return httpClient.post("/auth/refresh", undefined, requestConfig?.config);
	}

	logout(): Promise<void> {
		return httpClient.post("/auth/logout", undefined, undefined);
	}
}
