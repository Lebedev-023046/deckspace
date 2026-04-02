import type { RequestConfig } from "@/shared/api/http-client";
import type {
	LoginPayload,
	RegisterPayload,
} from "../repository/auth-payload.types";
import type { AuthRepository } from "../repository/auth-repository.types";

export class AuthService {
	private readonly authApi: AuthRepository;

	constructor(authApi: AuthRepository) {
		this.authApi = authApi;
	}

	async register(requestConfig: RequestConfig<RegisterPayload>) {
		return await this.authApi.register(requestConfig);
	}

	async login(requestConfig: RequestConfig<LoginPayload>) {
		return await this.authApi.login(requestConfig);
	}

	async refresh(requestConfig?: RequestConfig) {
		return await this.authApi.refresh(requestConfig);
	}

	async logout() {
		return await this.authApi.logout();
	}
}
