import type { UpdateDeckPayload } from "@/entities/deck/repository/deck.types";
import { Dialog } from "@/shared/ui/components/dialogs/dialog";
import NiceModal, { useModal } from "@ebay/nice-modal-react";

import type { Deck } from "@/entities/deck/model/deck.types";
import type { AsyncAction } from "@/shared/lib/reatom/reatom-types";
import { DeckForm } from "../../create-deck-form-dialog/form/create-deck.form";
import { useUpdateDeckForm } from "../form/use-update-deck-form";

interface UpdateDeckModalProps {
	updateAction: AsyncAction<UpdateDeckPayload>;
	deck: Deck;
}

export const UpdateDeckModal = NiceModal.create(
	(props: UpdateDeckModalProps) => {
		return (
			<UpdateDeckModalInner
				key={props.deck.id}
				updateAction={props.updateAction}
				deck={props.deck}
			/>
		);
	},
);

const UpdateDeckModalInner = ({ updateAction, deck }: UpdateDeckModalProps) => {
	const modal = useModal();

	const { form, handleFormSubmit } = useUpdateDeckForm({
		updateAction,
		deck,
	});

	const handleClose = () => {
		modal.remove();
		form.reset();
	};

	console.log({ error: updateAction.error() });

	return (
		<Dialog
			title="Edit Deck"
			actionText="Edit"
			open={modal.visible}
			isError={updateAction.error()}
			isLoading={!updateAction.ready()}
			onOpenChange={(open) => {
				if (!open) modal.hide();
			}}
			onOk={handleFormSubmit}
			onCancel={handleClose}
		>
			<DeckForm form={form} />
		</Dialog>
	);
};
