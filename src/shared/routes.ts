export const ROUTES = {
	MY_DESKS: {
		title: "My Deсks",
		path: "/",
		scope: "my",
	},
	EXPLORE_DECKS: {
		title: "Explore",
		path: "/",
		scope: "explore",
	},
	FAVORITE_DECKS: {
		title: "Favorites",
		path: "/",
		scope: "favorites",
	},
	DECK: {
		title: "Deck",
		path: "/decks/:id",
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
	ROUTES.EXPLORE_DECKS,
	ROUTES.FAVORITE_DECKS,
] as const;

export const UNAUTH_NAV_ROUTES = [ROUTES.EXPLORE_DECKS] as const;

export const getRoutes = () => Object.values(ROUTES);
export const getNavRoutes = () => Object.values(NAV_ROUTES);
export const getUnauthNavRoutes = () => Object.values(UNAUTH_NAV_ROUTES);

export type Route = (typeof ROUTES)[keyof typeof ROUTES];
export type NavRoute = (typeof NAV_ROUTES)[number];
