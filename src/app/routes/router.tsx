import { ErrorBoundary } from "react-error-boundary";
import { createBrowserRouter, Outlet } from "react-router-dom";
import { authRoutes } from "./auth.routes";
import { publicRoutes } from "./public.routes";

export const router = createBrowserRouter([
	{
		element: (
			<ErrorBoundary fallback={<div>Что-то пошло не так</div>}>
				<Outlet />
			</ErrorBoundary>
		),
		children: [...authRoutes, ...publicRoutes],
	},
]);
