import type { ComponentProps, ElementType } from "react";
import type { FieldValues, UseFormReturn } from "react-hook-form";

export type FormReturn<
	Inputs extends FieldValues,
	Outputs extends FieldValues,
> = UseFormReturn<Inputs, unknown, Outputs>;

export type FormUIProps<
	Element extends ElementType,
> = {
	label?: string;
	error?: string;
} & ComponentProps<Element>;
