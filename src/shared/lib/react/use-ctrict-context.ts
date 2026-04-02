import React from "react";

export const useStrictContext = <T>(context: React.Context<T | null>) => {
	const ctx = React.useContext(context);

	if (ctx === null) {
		throw new Error("useStrictContext: context is null");
	}
	return ctx;
};
