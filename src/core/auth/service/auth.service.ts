import type { RequestConfig } from "@/shared/api/http-client";
import { toastService } from "@/shared/service/toast.service";
import type {
	LoginPayload,
	RegisterPayload,
} from "../repository/auth-payload.types";
import type { AuthRepository } from "../repository/auth-repository.types";
import type { SessionStore } from "../session/session.store";

export class AuthService {
	private readonly authApi: AuthRepository;
	private setSession: SessionStore["setSession"];

	constructor(authApi: AuthRepository, setSession: SessionStore["setSession"]) {
		this.authApi = authApi;
		this.setSession = setSession;
	}

	async register(requestConfig: RequestConfig<RegisterPayload>) {
		try {
			const { data } = await this.authApi.register(requestConfig);
			this.setSession({ token: data.token, user: data.user });

			toastService.showSuccess("Welcome!");
		} catch (error) {
			toastService.showError("An error occurred while registering");
		}
	}

	async login(requestConfig: RequestConfig<LoginPayload>) {
		try {
			const { data } = await this.authApi.login(requestConfig);
			this.setSession({ token: data.token, user: data.user });
			toastService.showSuccess("Welcome back!");
		} catch (error) {
			toastService.showError("An error occurred while logging in");
		}
	}

	async refresh(requestConfig?: RequestConfig) {
		return await this.authApi.refresh(requestConfig);
	}

	async logout() {
		try {
			await this.authApi.logout();
			this.setSession({ token: null, user: null });
			toastService.showSuccess("Logged out successfully");
		} catch (error) {
			toastService.showError("An error occurred while logging out");
		}
	}
}
