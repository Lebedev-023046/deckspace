import type { CreateDeckPayload } from "@/entities/deck/repository/deck.types";
import type { DecksStore } from "@/entities/deck/store/deck.store";
import { Dialog } from "@/shared/ui/components/dialogs/dialog";
import { coverThemes } from "@/shared/ui/components/tile-select/utils/themes";
import {
	createDeckCover,
	getCoverThemeById,
} from "@/shared/ui/components/tile-select/utils/utils";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { CreateDeckForm } from "../forms/create-deck.form";
import { useCreateDeckForm } from "../forms/hooks/use-create-deck-form";
import type { CreateDeckFormOutput } from "../forms/schemas/create-deck.schema";
import { createDeckSchema } from "../forms/schemas/create-deck.schema";

interface CreateDeckModalProps {
	title: string;
	actionText?: string;
	defaultValues?: Partial<CreateDeckPayload>;
	onSubmitAction: DecksStore["createDeck"];
}

export const CreateDeckModal = NiceModal.create(
	({
		title = "New Deck",
		actionText = "Create",
		defaultValues = {},
		onSubmitAction,
	}: CreateDeckModalProps) => {
		const modal = useModal();

		const form = useCreateDeckForm({ defaultValues, schema: createDeckSchema });

		const handleSubmit = async (values: CreateDeckFormOutput) => {
			const theme = getCoverThemeById(coverThemes, values.coverThemeId);
			const payload: CreateDeckPayload = {
				title: values.title,
				description: values.description,
				isPublic: values.isPublic,
				tagIds: values.tagIds,
				coverImageUrl: theme
					? createDeckCover(values.title, theme)
					: values.coverImageUrl,
			};

			console.log({ values: payload });
			await onSubmitAction?.(payload);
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
					handleSubmit={handleSubmit}
					isPending={!onSubmitAction.ready()}
					onCancel={handleClose}
				/>
			</Dialog>
		);
	},
);
