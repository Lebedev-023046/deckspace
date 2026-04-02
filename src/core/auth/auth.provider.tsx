import { createDI } from "@/shared/lib/react/create-di";
import { useState } from "react";
import type { AuthRepository } from "./repository/auth-repository.types";
import { AuthService } from "./service/auth.service";

export const { Injector, useDI: useAuthSercive } = createDI<AuthService>();

export function AuthServiceProvider({
	authRepo,
	children,
}: {
	authRepo: AuthRepository;
	children: React.ReactNode;
}) {
	const [authService] = useState(() => new AuthService(authRepo));

	return <Injector value={authService}>{children}</Injector>;
}
