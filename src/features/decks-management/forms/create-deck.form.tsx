import { DeckTagModel } from "@/entities/deck-tag/model/deck-tag.model";

import { useDeckTagStore } from "@/entities/deck-tag/store/deck-tag.provider";
import { Button } from "@/shared/ui/base-components/button";
import { Select } from "@/shared/ui/components/select";
import { Show } from "@/shared/ui/components/show";
import { CheckboxField } from "@/shared/ui/form/checkbox-field";
import { Form } from "@/shared/ui/form/form";
import { InputField } from "@/shared/ui/form/input-field";
import type { FormReturn } from "@/shared/ui/form/types";
import { Controller } from "react-hook-form";
import type {
	CreateDeckFormInput,
	CreateDeckFormOutput,
} from "./schemas/create-deck.schema";

type CreateDeckFormProps = {
	form: FormReturn<CreateDeckFormInput, CreateDeckFormOutput>;
	onSubmit: (values: CreateDeckFormOutput) => void;
	onCancel?: () => void;
};

export const CreateDeckForm = ({
	form,
	onSubmit,
	onCancel,
}: CreateDeckFormProps) => {
	const { tagsResource } = useDeckTagStore();

	return (
		<Form form={form} onSubmit={onSubmit}>
			{({ register, formState: { errors } }) => (
				<>
					<InputField
						label="Title"
						placeholder="Deck name"
						error={errors.title?.message}
						{...register("title")}
					/>
					<InputField
						label="Description"
						placeholder="Deck description"
						error={errors.description?.message}
						{...register("description")}
					/>
					<CheckboxField
						label="Is Public"
						error={errors.isPublic?.message}
						{...register("isPublic")}
					/>
					<Controller
						control={form.control}
						name="tagIds"
						render={({ field: { onChange, value } }) => {
							const options = DeckTagModel.getTagsOptions(tagsResource.data());

							const selectedOptions = options.filter((option) =>
								value?.includes(option.value),
							);
							return (
								<Select
									isMulti
									placeholder="Select deck tags"
									isLoading={!tagsResource.ready()}
									options={options}
									onChange={(newValue) => {
										const ids = newValue?.map((option) => option.value) ?? [];
										onChange(ids);
									}}
									value={selectedOptions}
									styles={{
										container: (base) => ({
											...base,
											width: "100%",
										}),
									}}
								/>
							);
						}}
					/>

					<div className="flex gap-2 ml-auto">
						<Show when={!!onCancel}>
							<Button onClick={onCancel} type="button" variant="ghost">
								Cancel
							</Button>
						</Show>
						<Button type="submit" variant="secondary">
							Create Deck
						</Button>
					</div>
				</>
			)}
		</Form>
	);
};
