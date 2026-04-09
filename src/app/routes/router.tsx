import { SessionStoreProvider } from "@/core/auth/session/session.provider";
import { createBrowserRouter, Outlet } from "react-router-dom";
import { authRoutes } from "./auth.routes";
import { publicRoutes } from "./public.routes";

export const router = createBrowserRouter([
	{
		element: (
			<SessionStoreProvider>
				<Outlet />
			</SessionStoreProvider>
		),
		children: [...authRoutes, ...publicRoutes],
	},
]);
