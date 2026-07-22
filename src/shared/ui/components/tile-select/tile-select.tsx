import { cn } from "@/shared/lib/utils";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
} from "@/shared/ui/base-components/field";
import {
	RadioGroup,
	RadioGroupItem,
} from "@/shared/ui/base-components/radio-group";
import { coverThemes } from "./utils/themes";
import type { CoverTheme } from "./utils/types";
import { Show } from "../show";

type TileSelectProps = {
	value?: string;
	onValueChange: (value: string) => void;
	label?: string;
	description?: string;
	error?: string;
	options?: CoverTheme[];
	className?: string;
};

export function TileSelect({
	label = "Background",
	description = "Choose a cover style for the deck.",
	options = coverThemes,
	value,
	onValueChange,
	error,
	className,
}: TileSelectProps) {
	return (
		<Field className={className}>
			<FieldLabel>{label}</FieldLabel>
			<Show when={!!description} fallback={null}>
				<FieldDescription>{description}</FieldDescription>
			</Show>
			<RadioGroup
				className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 max-h-30 overflow-auto"
				onValueChange={onValueChange}
				value={value}
			>
				{options.map((theme) => {
					const isSelected = value === theme.assetPath;

					return (
						<label
							className={cn(
								"relative block cursor-pointer rounded-xl border transition",
								isSelected
									? "border-primary ring-2 ring-primary/20"
									: "border-border hover:border-primary/50",
							)}
							key={theme.id}
						>
							<RadioGroupItem
								className="absolute inset-0 opacity-0 pointer-events-none"
								value={theme.assetPath}
							/>
							<div className="p-2">
								<div
									aria-hidden="true"
									className="min-h-10 w-full rounded-lg bg-cover bg-center bg-no-repeat"
									style={{ backgroundImage: `url("${theme.assetPath}")` }}
								/>
								<div
									aria-hidden="true"
									className={cn(
										"hidden mt-2 h-2.5 w-2.5 rounded-full transition",
										isSelected ? "bg-primary" : "bg-muted",
									)}
								/>
							</div>
						</label>
					);
				})}
			</RadioGroup>
			<Show when={!!error} fallback={null}>
				<FieldError>{error}</FieldError>
			</Show>
		</Field>
	);
}
