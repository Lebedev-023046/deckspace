import type { CreateDeckPayload } from "@/entities/deck/repository/deck.types";
import { Dialog } from "@/shared/ui/components/dialogs/dialog";
import NiceModal, { useModal } from "@ebay/nice-modal-react";

import type { AsyncAction } from "@/shared/lib/reatom/reatom-types";
import { DeckForm } from "../form/create-deck.form";
import { useCreateDeckForm } from "../form/use-create-deck-form";

interface CreateDeckModalProps {
	createAction: AsyncAction<CreateDeckPayload>;
}

export const CreateDeckModal = NiceModal.create(
	({ createAction }: CreateDeckModalProps) => {
		const modal = useModal();
		const { form, handleFormSubmit } = useCreateDeckForm({ createAction });

		const handleClose = () => {
			modal.remove();
			form.reset();
		};

		return (
			<Dialog
				title="Create Deck"
				actionText="Create"
				open={modal.visible}
				isLoading={!createAction.ready()}
				onOpenChange={(open) => {
					if (!open) modal.hide();
				}}
				onOk={handleFormSubmit}
				onCancel={handleClose}
			>
				<DeckForm form={form} />
			</Dialog>
		);
	},
);
