import type {
	SignUpFormInputs,
	SignUpFormOutputs,
} from "@/core/auth/schemas/auth.schema";
import { AuthLink } from "@/core/auth/ui/auth-link";
import { ROUTES } from "@/shared/routes";
import { Button } from "@/shared/ui/base-components/button";
import { Form } from "@/shared/ui/form/form";
import { InputField } from "@/shared/ui/form/input-field";
import type { FormReturn } from "@/shared/ui/form/types";

type SignUpFormProps = {
	form: FormReturn<SignUpFormInputs, SignUpFormOutputs>;
	onSubmit: (values: SignUpFormOutputs) => void;
};

export function SignUpForm({ form, onSubmit }: SignUpFormProps) {
	return (
		<Form form={form} onSubmit={onSubmit} className="flex flex-col gap-5">
			{({ register, formState: { errors } }) => (
				<>
					<InputField
						label="Username"
						placeholder="Введите имя"
						error={errors["username"]?.message}
						{...register("username")}
					/>
					<InputField
						label="Email"
						placeholder="Enter your email"
						error={errors["email"]?.message}
						{...register("email")}
					/>
					<InputField
						label="Age"
						placeholder="Enter your age"
						error={errors["age"]?.message}
						{...register("age")}
					/>
					<InputField
						label="Password"
						type="password"
						placeholder="Введите пароль"
						error={errors["password"]?.message}
						{...register("password")}
					/>
					<InputField
						label="Confirm Password"
						type="password"
						placeholder="Подтвердите пароль"
						error={errors["confirmPassword"]?.message}
						{...register("confirmPassword")}
					/>
					<Button type="submit" variant="default" size="default">
						Sign Up
					</Button>

					<AuthLink
						to={ROUTES.AUTH.SIGN_IN.path}
						text="Already have an account?"
						linkText="Sign In"
					/>
				</>
			)}
		</Form>
	);
}
