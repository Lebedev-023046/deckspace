import type { ComponentProps, JSX, JSXElementConstructor } from "react";
import type { FieldValues, UseFormReturn } from "react-hook-form";

export type FormReturn<
	Inputs extends FieldValues,
	Outputs extends FieldValues,
> = UseFormReturn<Inputs, unknown, Outputs>;

export type FormUIProps<
	Element extends keyof JSX.IntrinsicElements | JSXElementConstructor<any>,
> = {
	label?: string;
	error?: string;
} & ComponentProps<Element>;
