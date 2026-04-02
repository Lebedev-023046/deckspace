import { useAuthSercive } from "@/core/auth/auth.provider";
import {
	signUpSchema,
	type SignUpFormOutputs,
} from "@/core/auth/schemas/auth.schema";
import { ROUTES } from "@/shared/routes";
import { useNavigate } from "react-router-dom";
import { useSignUpForm } from "./sign-up-form/use-sign-up.form";

export function useSignUpPageFacade() {
	const authService = useAuthSercive();

	const navigate = useNavigate();

	const form = useSignUpForm({
		defaultValues: {
			username: "",
			age: 0,
			email: "",
			password: "",
			confirmPassword: "",
		},
		schema: signUpSchema,
	});

	const handleRegister = async (values: SignUpFormOutputs) => {
		await authService.register({
			params: {
				name: values.username,
				age: values.age,
				email: values.email,
				password: values.password,
			},
		});
		form.reset();
		navigate(ROUTES.MY_DESKS.path);
	};

	return { form, handleRegister };
}
