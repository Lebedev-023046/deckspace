import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { ZodType } from "zod";
import {
	type CreateDeckFormInput,
	type CreateDeckFormOutput,
} from "../schemas/create-deck.schema";

interface Props {
	defaultValues?: Partial<CreateDeckFormInput>;
	schema: ZodType<CreateDeckFormOutput, CreateDeckFormInput>;
}

export const useCreateDeckForm = ({ defaultValues, schema }: Props) => {
	const form = useForm<CreateDeckFormInput, unknown, CreateDeckFormOutput>({
		resolver: zodResolver(schema),
		defaultValues: {
			title: defaultValues?.title ?? "",
			description: defaultValues?.description ?? "",
			isPublic: defaultValues?.isPublic ?? false,
			tagIds: defaultValues?.tagIds ?? [],
			coverThemeId: undefined,
			coverImageUrl: defaultValues?.coverImageUrl ?? "",
		},
	});

	return form;
};
