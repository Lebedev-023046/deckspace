import ReactSelect from "react-select";
import { createCustomStyles } from "./styles";
import { applySelectTheme } from "./theme";
import type { SelectProps } from "./types";

export function Select<Option, IsMulti extends boolean = false>({
	isMulti,
	options,
	...props
}: SelectProps<Option, IsMulti>) {
	return (
		<ReactSelect<Option, IsMulti>
			isMulti={isMulti}
			options={options}
			styles={createCustomStyles<Option, IsMulti>()}
			theme={applySelectTheme}
			className="w-60"
			{...props}
		/>
	);
}
