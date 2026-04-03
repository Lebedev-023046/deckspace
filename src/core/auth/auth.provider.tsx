import { createDI } from "@/shared/lib/react/create-di";
import { useState } from "react";
import type { AuthRepository } from "./repository/auth-repository.types";
import { AuthService } from "./service/auth.service";
import { useSessionStore } from "./session/session.provider";

export const { Injector, useDI: useAuthSercive } = createDI<AuthService>();

export function AuthServiceProvider({
	authRepo,
	children,
}: {
	authRepo: AuthRepository;
	children: React.ReactNode;
}) {
	const { setSession } = useSessionStore();

	const [authService] = useState(() => new AuthService(authRepo, setSession));

	return <Injector value={authService}>{children}</Injector>;
}
