import type { GroupBase, StylesConfig } from "react-select";

export const createCustomStyles = <
	Option,
	IsMulti extends boolean = boolean,
>(): StylesConfig<Option, IsMulti, GroupBase<Option>> => {
	return {
		container: (base) => ({
			...base,
		}),
		control: (base) => ({
			...base,
		}),

		valueContainer: (base) => ({
			...base,
			flexWrap: "nowrap",
			overflowX: "auto",
			overflowY: "hidden",
		}),

		multiValue: (base) => ({
			...base,
			flex: "0 0 auto",
		}),
	};
};
