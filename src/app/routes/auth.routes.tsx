import { AuthServiceProvider } from "@/core/auth/auth.provider";
import { AuthApi } from "@/core/auth/repository/auth.api";
import { SignInPage } from "@/pages/sign-in-page/sign-in.page";
import { SignUpPage } from "@/pages/sign-up-page/sign-up.page";
import { ROUTES } from "@/shared/routes";
import { Outlet, type RouteObject } from "react-router-dom";

export const authRoutes: RouteObject[] = [
	{
		element: (
			<AuthServiceProvider authRepo={new AuthApi()}>
				<Outlet />
			</AuthServiceProvider>
		),
		children: [
			{ path: ROUTES.AUTH.SIGN_IN.path, element: <SignInPage /> },
			{ path: ROUTES.AUTH.REGISTER.path, element: <SignUpPage /> },
		],
	},
];
