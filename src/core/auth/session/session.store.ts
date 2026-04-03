import { atom, computed, withSessionStorage } from "@reatom/core";
import type { Session } from "./session.types";

export function createSessionStore() {
	const session = atom<Session>({
		user: null,
		token: null,
	}).extend(withSessionStorage("SESSION_KEY"));

	const user = computed(() => session().user);

	const isAuthenticated = computed(
		() => session().token !== null && session().user !== null,
	);

	const getSession = () => session();
	const setSession = ({ user, token }: Session) => {
		session.set((prev) => ({ ...prev, user, token }));
	};

	const getToken = () => session().token;
	const setToken = (token: Session["token"]) => {
		session.set((prev) => ({ ...prev, token }));
	};
	const clearSession = () => {
		session.set((prev) => ({ ...prev, user: null, token: null }));
	};

	return {
		user,
		isAuthenticated,
		getSession,
		setSession,
		getToken,
		setToken,
		clearSession,
	};
}

// logout method relates to authApi, but used in session context. That is why we need to expand the type for SessionStore (otherwise we would inject authApi in createSessionStore and create explicit logout method in SessionStore)
export type SessionStore = ReturnType<typeof createSessionStore> & {
	logout: () => Promise<void>;
};
