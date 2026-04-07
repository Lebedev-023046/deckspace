import type { Props as ReactSelectProps } from "react-select";

export type Option = { value: string; label: string };

export interface SelectProps extends ReactSelectProps<Option> {}
