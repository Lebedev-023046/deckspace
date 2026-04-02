import { AuthFormLayout } from "@/core/auth/ui/auth-form.layout";
import { SignInForm } from "./sign-in-form/sign-in.form";
import { useSignInPageFacade } from "./use-signin-page.facade";

export function SignInPage() {
	const { form, handleSignIn } = useSignInPageFacade();

	return (
		<AuthFormLayout title="Sign In">
			<SignInForm form={form} onSubmit={handleSignIn} />
		</AuthFormLayout>
	);
}
