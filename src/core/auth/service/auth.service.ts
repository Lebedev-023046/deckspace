import { withErrorHandling } from "@/shared/api/errors/withErrorHandling";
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
		return withErrorHandling(async () => {
			const { data } = await this.authApi.register(requestConfig);
			this.setSession({ token: data.token, user: data.user });
			toastService.showSuccess("Welcome!");
		});
	}

	async login(requestConfig: RequestConfig<LoginPayload>) {
		return withErrorHandling(async () => {
			const { data } = await this.authApi.login(requestConfig);
			this.setSession({ token: data.token, user: data.user });
			toastService.showSuccess("Welcome back!");
		});
	}

	async refresh(requestConfig?: RequestConfig) {
		return withErrorHandling(async () => {
			const { data } = await this.authApi.refresh(requestConfig);
			this.setSession({ token: data.token, user: data.user });
		});
	}

	async logout() {
		return withErrorHandling(async () => {
			await this.authApi.logout();
			this.setSession({ token: null, user: null });
			toastService.showSuccess("Logged out successfully");
		});
	}
}
