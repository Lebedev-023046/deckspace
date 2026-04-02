import type {
	SignInFormInputs,
	SignInFormOutputs,
} from "@/core/auth/schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { ZodType } from "zod";

interface Props {
	defaultValues?: Partial<SignInFormInputs>;
	schema: ZodType<SignInFormOutputs, SignInFormInputs>;
}

export function useSignInForm({ defaultValues, schema }: Props) {
	return useForm<SignInFormInputs, unknown, SignInFormOutputs>({
		defaultValues,
		resolver: zodResolver(schema),
	});
}
