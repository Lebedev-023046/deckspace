import type { Deck } from "@/entities/deck/model/deck.types";
import type { UpdateDeckPayload } from "@/entities/deck/repository/deck.types";
import type { AsyncAction } from "@/shared/lib/reatom/reatom-types";
import { useModal } from "@ebay/nice-modal-react";
import { deckSchema, type DeckFormSchema } from "../../common/deck.schema";
import { useDeckForm } from "../../common/use-deck.form";

interface Props {
	updateAction: AsyncAction<UpdateDeckPayload>;
	deck: Deck;
}

export const useUpdateDeckForm = ({ updateAction, deck }: Props) => {
	const modal = useModal();

	// console.log({ deck });

	const { form, handleSubmit } = useDeckForm({
		defaultValues: {
			title: deck.title,
			description: deck.description,
			isPublic: deck.isPublic(),
			tagIds: deck.deckTags.map((tag) => tag.id),
			coverImageUrl: deck.coverImageUrl,
		},
		schema: deckSchema,
	});

	const onSubmit = async (values: DeckFormSchema) => {
		await updateAction({
			...values,
			description: values.description ?? "",
			tagIds: values.tagIds ?? [],
			id: deck.id,
		});
		form.reset();
		modal.remove();
	};

	return {
		form,
		handleFormSubmit: () => handleSubmit(onSubmit),
	};
};
