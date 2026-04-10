import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type UseFormProps } from "react-hook-form";
import type z from "zod";
import type { DeckFormSchema } from "./deck.schema";

type UseDeckFormDeps = {
	schema: z.ZodType<DeckFormSchema, DeckFormSchema>;
} & UseFormProps<DeckFormSchema>;

export const useDeckForm = ({ schema, ...options }: UseDeckFormDeps) => {
	const form = useForm<DeckFormSchema>({
		resolver: zodResolver(schema),
		...options,
	});

	const handleSubmit = (onSubmit?: (values: DeckFormSchema) => void) =>
		form.handleSubmit((values) => {
			onSubmit?.(values);
		})();

	return {
		handleSubmit,
		form,
	};
};
