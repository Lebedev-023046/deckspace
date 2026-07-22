import { Spinner } from "../base-components/spinner";
import { Show } from "./show";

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
	return (
		<Show
			when={!isLoading}
			fallback={loadingSlot ?? <Spinner className="mx-auto mt-5" />}
		>
			<Show
				when={!isError}
				fallback={errorSlot ?? <div>Something went wrong</div>}
			>
				<Show when={data !== undefined} data={data} fallback={null}>
					{(definedData) => children(definedData)}
				</Show>
			</Show>
		</Show>
	);
};
