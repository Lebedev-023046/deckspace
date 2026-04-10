import type { CreateDeckPayload } from "@/entities/deck/repository/deck.types";
import { Dialog } from "@/shared/ui/components/dialogs/dialog";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { CreateDeckForm } from "../forms/create-deck.form";
import { useCreateDeckForm } from "../forms/hooks/use-create-deck-form";
import { createDeckSchema } from "../forms/schemas/create-deck.schema";

interface CreateDeckModalProps {
	title: string;
	actionText?: string;
	defaultValues?: Partial<CreateDeckPayload>;
	onSubmit?: (values: CreateDeckPayload) => Promise<void>;
}

export const CreateDeckModal = NiceModal.create(
	({
		title = "New Deck",
		actionText = "Create",
		defaultValues = {},
		onSubmit,
	}: CreateDeckModalProps) => {
		const modal = useModal();

		const form = useCreateDeckForm({ defaultValues, schema: createDeckSchema });

		const handleSubmit = async (values: CreateDeckPayload) => {
			console.log({ values });
			await onSubmit?.(values);
			handleClose();
		};

		const handleClose = () => {
			modal.remove();
			form.reset();
		};

		return (
			<Dialog
				title={title}
				actionText={actionText}
				open={modal.visible}
				onOpenChange={(open) => {
					if (!open) modal.hide();
				}}
			>
				<CreateDeckForm
					form={form}
					onSubmit={handleSubmit}
					onCancel={handleClose}
				/>
			</Dialog>
		);
	},
);
