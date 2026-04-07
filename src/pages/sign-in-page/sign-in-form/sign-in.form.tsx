import type {
	SignInFormInputs,
	SignInFormOutputs,
} from "@/core/auth/schemas/auth.schema";
import { AuthLink } from "@/core/auth/ui/auth-link";
import { ROUTES } from "@/shared/routes";
import { Button } from "@/shared/ui/base-components/button";
import { Form } from "@/shared/ui/form/form";
import { InputField } from "@/shared/ui/form/input-field";
import type { FormReturn } from "@/shared/ui/form/types";

type SignInFormProps = {
	form: FormReturn<SignInFormInputs, SignInFormOutputs>;
	onSubmit: (values: SignInFormOutputs) => void;
};

export function SignInForm({ form, onSubmit }: SignInFormProps) {
	return (
		<Form form={form} onSubmit={onSubmit} className="flex flex-col gap-5">
			{({ register, formState: { errors } }) => (
				<>
					<InputField
						label="Email"
						placeholder="email"
						error={errors.email?.message}
						{...register("email")}
					/>
					<InputField
						label="Password"
						placeholder="password"
						error={errors.password?.message}
						{...register("password")}
					/>
					<Button type="submit">Sign In</Button>
					<AuthLink
						to={ROUTES.AUTH.REGISTER.path}
						text="Don't have an account?"
						linkText="Sign Up"
					/>
				</>
			)}
		</Form>
	);
}
