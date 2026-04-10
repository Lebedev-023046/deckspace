import type { Action, AsyncExt } from "@reatom/core";

export type AsyncAction<Params, Result = void> = Action<
	[Params],
	Promise<Result>
> &
	AsyncExt<[Params], Result>;
