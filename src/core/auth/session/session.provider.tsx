import { createDI } from "@/shared/lib/react/create-di";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setupInterceptors } from "../auth.interceptors";
import { authApi } from "../repository/auth.api";
import { createSessionStore, type SessionStore } from "./session.store";

export const { Injector, useDI: useSessionStore } = createDI<SessionStore>();

export function SessionStoreProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const navigate = useNavigate();
	const [sessionStore] = useState(() => {
		const store = createSessionStore();

		setupInterceptors({
			navigate,
			getToken: store.getToken,
			setSession: store.setSession,
			refresh: async () => {
				const { data: newToken } = await authApi.refresh();
				return { token: newToken.token, user: newToken.user };
			},
			logout: async () => {
				store.clearSession();
				await authApi.logout();
			},
		});

		return Object.assign(store, {
			logout: async () => {
				store.clearSession();
				await authApi.logout();
			},
		});
	});

	return <Injector value={sessionStore}>{children}</Injector>;
}
