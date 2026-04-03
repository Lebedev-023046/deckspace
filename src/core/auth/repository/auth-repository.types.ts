import type { ApiResponse, RequestConfig } from "@/shared/api/http-client";
import type { LoginPayload, RegisterPayload } from "./auth-payload.types";
import type { AuthDTO } from "./auth-response.types";

export interface AuthRepository {
	register(requestConfig: RequestConfig<RegisterPayload>): ApiResponse<AuthDTO>;
	login(requestConfig: RequestConfig<LoginPayload>): ApiResponse<AuthDTO>;
	refresh(requestConfig?: RequestConfig): ApiResponse<AuthDTO>;
	logout(): Promise<void>;
}
