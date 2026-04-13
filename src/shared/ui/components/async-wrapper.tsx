import { Spinner } from "../base-components/spinner";

interface AsyncWrapperProps<T> {
	isLoading?: boolean;
	loadingSlot?: React.ReactNode;
	isError?: boolean;
	errorSlot?: React.ReactNode;
	data?: T;
	children: (data: T) => React.ReactNode | React.ReactNode;
}

export const AsyncWrapper = <T,>({
	isLoading,
	loadingSlot,
	isError,
	errorSlot,
	data,
	children,
}: AsyncWrapperProps<T>) => {
	if (isLoading) return loadingSlot ?? <Spinner className="mx-auto mt-5" />;

	if (isError) return errorSlot ?? <div>Something went wrong</div>;

	if (data === undefined) return undefined;

	return <>{children(data)}</>;
};
