import type { Props as ReactSelectProps } from "react-select";

export type Option<T extends string = string> = { value: T; label: string };

export interface SelectProps<
	Option,
	isMulti extends boolean = false,
> extends ReactSelectProps<Option, isMulti> {}
