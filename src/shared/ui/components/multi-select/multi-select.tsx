import type { Props as ReactSelectProps } from "react-select";
import ReactSelect from "react-select";
import { applySelectTheme } from "./theme";

const defaultOptions = [
	{ value: "chocolate", label: "Chocolate" },
	{ value: "strawberry", label: "Strawberry" },
	{ value: "vanilla", label: "Vanilla" },
];

type Option = { value: string; label: string };

interface SelectProps extends ReactSelectProps<Option> {}

export function Select({ isMulti, options, ...props }: SelectProps) {
	return (
		<ReactSelect
			isMulti={isMulti}
			options={options ?? defaultOptions}
			theme={applySelectTheme}
			{...props}
		/>
	);
}
