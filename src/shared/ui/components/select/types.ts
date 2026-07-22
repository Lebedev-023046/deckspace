import type { Props as ReactSelectProps } from "react-select";

export type Option<T extends string = string> = { value: T; label: string };

export type SelectProps<
	TOption,
	isMulti extends boolean = false,
> = ReactSelectProps<TOption, isMulti>;
