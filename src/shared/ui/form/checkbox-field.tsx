import { useId } from "react";
import { Checkbox } from "../base-components/checkbox";
import { Field, FieldGroup, FieldLabel } from "../base-components/field";

type CheckboxFieldProps = {
	label: string;
	error?: string;
} & React.ComponentProps<typeof Checkbox>;

export const CheckboxField = ({ label, error }: CheckboxFieldProps) => {
	const id = useId();

	return (
		<FieldGroup>
			<Field orientation="horizontal" data-invalid={!!error}>
				<Checkbox id={id} aria-invalid={!!error} />
				<FieldLabel htmlFor={id}>{label}</FieldLabel>
			</Field>
		</FieldGroup>
	);
};
