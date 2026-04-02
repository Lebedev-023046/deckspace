import {
	FormProvider,
	type FieldValues,
	type UseFormReturn,
} from "react-hook-form";

interface FormProps<
	TFieldsValue extends FieldValues = FieldValues,
	TContext = any,
	TTransformedValues = TFieldsValue,
> {
	form: UseFormReturn<TFieldsValue, TContext, TTransformedValues>;
	className?: string;
	children: (
		form: UseFormReturn<TFieldsValue, TContext, TTransformedValues>,
	) => React.ReactNode;
	onSubmit: (values: TTransformedValues) => void | Promise<void>;
}

export function Form<
	TFieldsValues extends FieldValues = FieldValues,
	TContext = any,
	TTransformedValues = TFieldsValues,
>({
	form,
	className,
	children,
	onSubmit,
}: FormProps<TFieldsValues, TContext, TTransformedValues>) {
	return (
		<FormProvider {...form}>
			<form className={className} onSubmit={form.handleSubmit(onSubmit)}>
				{children(form)}
			</form>
		</FormProvider>
	);
}
