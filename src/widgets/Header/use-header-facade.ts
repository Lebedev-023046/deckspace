import { useSessionStore } from "@/core/auth/session/session.provider";
import { getNavRoutes, getUnauthNavRoutes, ROUTES } from "@/shared/routes";
import { useNavigate } from "react-router-dom";

export function useHeaderFacade() {
	const { isAuthenticated, logout } = useSessionStore();
	const navigate = useNavigate();
	const getRoutes = isAuthenticated() ? getNavRoutes : getUnauthNavRoutes;

	const handleLogout = async () => {
		await logout();
		navigate(ROUTES.AUTH.SIGN_IN.path);
	};

	return { isAuthenticated: isAuthenticated(), handleLogout, getRoutes };
}
