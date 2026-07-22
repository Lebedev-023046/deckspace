import { useId } from "react";
import { Field, FieldError, FieldLabel } from "../base-components/field";
import { Input } from "../base-components/input";
import type { FormUIProps } from "./types";
import { Show } from "../components/show";

export const InputField = ({
	label,
	error,
	...props
}: FormUIProps<"input">) => {
	const id = useId();

	return (
		<Field>
			<Show when={!!label} fallback={null}>
				<FieldLabel htmlFor={id}>{label}</FieldLabel>
			</Show>
			<Input autoComplete="off" id={id} {...props} />
			<Show when={!!error} fallback={null}>
				<FieldError>{error}</FieldError>
			</Show>
		</Field>
	);
};
