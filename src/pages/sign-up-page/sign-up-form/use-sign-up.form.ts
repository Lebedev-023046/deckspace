import type {
	SignUpFormInputs,
	SignUpFormOutputs,
} from "@/core/auth/schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { ZodType } from "zod";

interface Props {
	defaultValues?: Partial<SignUpFormInputs>;
	schema: ZodType<SignUpFormOutputs, SignUpFormInputs>;
}

export function useSignUpForm({ defaultValues, schema }: Props) {
	return useForm<SignUpFormInputs, unknown, SignUpFormOutputs>({
		defaultValues,
		resolver: zodResolver(schema),
	});
}
