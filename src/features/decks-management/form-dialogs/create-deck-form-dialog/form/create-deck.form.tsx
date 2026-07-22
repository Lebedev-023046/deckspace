import { DeckTagModel } from "@/entities/deck-tag/model/deck-tag.model";

import { useDeckTagStore } from "@/entities/deck-tag/store/deck-tag.provider";
import { Select } from "@/shared/ui/components/select";
import { TileSelect } from "@/shared/ui/components/tile-select/tile-select";
import { coverThemes } from "@/shared/ui/components/tile-select/utils/themes";
import { CheckboxField } from "@/shared/ui/form/checkbox-field";
import { Form } from "@/shared/ui/form/form";
import { InputField } from "@/shared/ui/form/input-field";
import type { FormReturn } from "@/shared/ui/form/types";
import { reatomComponent } from "@reatom/react";
import { Controller } from "react-hook-form";
import type { DeckFormSchema } from "../../common/deck.schema";

type Props = {
	form: FormReturn<DeckFormSchema, DeckFormSchema>;
};

export const DeckForm = reatomComponent(function DeckForm({ form }: Props) {
	const { tagsResource } = useDeckTagStore();

	return (
		<Form form={form}>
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

					<Controller
						control={form.control}
						name="coverImageUrl"
						render={({ field }) => (
							<TileSelect
								description="Choose a background preset for the deck cover"
								error={errors.coverImageUrl?.message}
								onValueChange={field.onChange}
								options={coverThemes}
								value={field.value ?? coverThemes[0].assetPath}
							/>
						)}
					/>
				</>
			)}
		</Form>
	);
});
