import { useId } from "react";
import { Field, FieldError, FieldLabel } from "../field";
import { Input } from "../input";
import type { FormUIProps } from "./types";

export const InputField = ({
	label,
	error,
	...props
}: FormUIProps<"input">) => {
	const id = useId();

	return (
		<Field>
			{label && <FieldLabel htmlFor="input-id">{label}</FieldLabel>}
			<Input autoComplete="off" id={id} {...props} />
			{error && <FieldError>{error}</FieldError>}
		</Field>
	);
};
