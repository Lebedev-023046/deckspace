import { cn } from "@/shared/lib/utils";
import {
	FormProvider,
	type FieldValues,
	type UseFormReturn,
} from "react-hook-form";

interface FormProps<
	TFieldsValue extends FieldValues = FieldValues,
	TContext = unknown,
	TTransformedValues = TFieldsValue,
> {
	form: UseFormReturn<TFieldsValue, TContext, TTransformedValues>;
	className?: string;
	children: (
		form: UseFormReturn<TFieldsValue, TContext, TTransformedValues>,
	) => React.ReactNode;
	onSubmit?: (values: TTransformedValues) => void | Promise<void>;
}

export function Form<
	TFieldsValues extends FieldValues = FieldValues,
	TContext = unknown,
	TTransformedValues = TFieldsValues,
>({
	form,
	className,
	children,
	onSubmit,
}: FormProps<TFieldsValues, TContext, TTransformedValues>) {
	return (
		<FormProvider {...form}>
			<form
				className={cn("flex flex-col gap-5", className)}
				onSubmit={
					onSubmit
						? form.handleSubmit(onSubmit, (errors) => console.error(errors))
						: undefined
				}
			>
				{children(form)}
			</form>
		</FormProvider>
	);
}
