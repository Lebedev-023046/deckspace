import { AuthFormLayout } from "@/core/auth/ui/auth-form.layout";
import { SignUpForm } from "./sign-up-form/sign-up.form";
import { useSignUpPageFacade } from "./use-signup-page.facade";

export function SignUpPage() {
	const { form, handleRegister } = useSignUpPageFacade();
	return (
		<AuthFormLayout title="Sign Up">
			<SignUpForm form={form} onSubmit={handleRegister} />
		</AuthFormLayout>
	);
}
