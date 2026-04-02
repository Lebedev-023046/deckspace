export const ROUTES = {
	MY_DESKS: {
		title: "My Desks",
		path: "/",
	},
	EXPLORE: {
		title: "Explore",
		path: "/explore",
	},
	FAVORITES: {
		title: "Favorites",
		path: "/favorites",
	},
	AUTH: {
		title: "Auth",
		path: "/auth",
		REGISTER: {
			title: "Register",
			path: "/auth/sign-up",
		},
		SIGN_IN: {
			title: "Sign In",
			path: "/auth/sign-in",
		},
	},
} as const;

export const NAV_ROUTES = [
	ROUTES.MY_DESKS,
	ROUTES.EXPLORE,
	ROUTES.FAVORITES,
] as const;

export const getRoutes = () => Object.values(ROUTES);
export const getNavRoutes = () => Object.values(NAV_ROUTES);

export type Route = (typeof ROUTES)[keyof typeof ROUTES];
