import { createStrictContext } from "./create-strict-context";
import { useStrictContext } from "./use-ctrict-context";

export const createDI = <T>() => {
	const injector = createStrictContext<T>();
	const useDI = () => useStrictContext(injector);
	return { Injector: injector.Provider, useDI };
};
