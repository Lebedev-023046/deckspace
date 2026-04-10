import type { CreateDeckPayload } from "@/entities/deck/repository/deck.types";
import type { AsyncAction } from "@/shared/lib/reatom/reatom-types";
import { coverThemes } from "@/shared/ui/components/tile-select/utils/themes";
import { useModal } from "@ebay/nice-modal-react";
import { deckSchema, type DeckFormSchema } from "../../common/deck.schema";
import { useDeckForm } from "../../common/use-deck.form";

interface Props {
	createAction: AsyncAction<CreateDeckPayload>;
}

export const useCreateDeckForm = ({ createAction }: Props) => {
	const modal = useModal();
	const { form, handleSubmit } = useDeckForm({
		defaultValues: {
			title: "",
			description: "",
			isPublic: false,
			tagIds: [],
			coverImageUrl: coverThemes[0].assetPath,
		},
		schema: deckSchema,
	});

	const onSubmit = async (values: DeckFormSchema) => {
		await createAction(values);
		form.reset();
		modal.remove();
	};

	return {
		form,
		handleFormSubmit: () => handleSubmit(onSubmit),
	};
};
