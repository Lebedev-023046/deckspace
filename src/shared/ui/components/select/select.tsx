import ReactSelect from "react-select";
import { applySelectTheme } from "./theme";
import type { SelectProps } from "./types";

const defaultOptions = [
	{ value: "chocolate", label: "Chocolate" },
	{ value: "strawberry", label: "Strawberry" },
	{ value: "vanilla", label: "Vanilla" },
];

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
