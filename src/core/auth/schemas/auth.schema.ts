import { z } from "zod";

const baseSchema = z.object({
	email: z.email(),
	password: z.string().min(8, {
		message: "Password must be at least 8 characters long",
	}),
});

export const signUpSchema = baseSchema
	.extend({
		username: z.string().min(1, {
			message: "Name is required",
		}),
		age: z.coerce.number().min(10, {
			message: "You must be at least 10 years old",
		}),
		confirmPassword: z.string().min(8, {
			message: "Confirm password is required",
		}),
	})
	.refine((data) => data.password === data.confirmPassword, {
		error: "Passwords should match",
		path: ["confirmPassword"],
	});

export const signInSchema = baseSchema;

export type SignUpFormInputs = z.input<typeof signUpSchema>;
export type SignUpFormOutputs = z.output<typeof signUpSchema>;

export type SignInFormInputs = z.input<typeof signInSchema>;
export type SignInFormOutputs = z.output<typeof signInSchema>;
