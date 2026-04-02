import { useAuthSercive } from "@/core/auth/auth.provider";
import {
	signInSchema,
	type SignInFormOutputs,
} from "@/core/auth/schemas/auth.schema";
import { ROUTES } from "@/shared/routes";
import { useNavigate } from "react-router-dom";
import { useSignInForm } from "./sign-in-form/use-sign-in.form";

export function useSignInPageFacade() {
	const authService = useAuthSercive();

	const navigate = useNavigate();

	const form = useSignInForm({
		defaultValues: {
			email: "",
			password: "",
		},
		schema: signInSchema,
	});

	const handleSignIn = async (values: SignInFormOutputs) => {
		await authService.login({
			params: {
				email: values.email,
				password: values.password,
			},
		});
		form.reset();
		navigate(ROUTES.MY_DESKS.path);
	};

	return { form, handleSignIn };
}
