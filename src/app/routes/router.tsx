import { SessionStoreProvider } from "@/core/auth/session/session.provider";
import { ErrorBoundary } from "react-error-boundary";
import { createBrowserRouter, Outlet } from "react-router-dom";
import { authRoutes } from "./auth.routes";
import { publicRoutes } from "./public.routes";

export const router = createBrowserRouter([
	{
		element: (
			<ErrorBoundary fallback={<div>Что-то пошло не так</div>}>
				<SessionStoreProvider>
					<Outlet />
				</SessionStoreProvider>
			</ErrorBoundary>
		),
		children: [...authRoutes, ...publicRoutes],
	},
]);
