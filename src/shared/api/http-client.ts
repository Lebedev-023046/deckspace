import axios, {
	type AxiosResponse,
	type AxiosRequestConfig as OriginalAxiosRequestConfig,
} from "axios";

import qs from "qs";

export const API_BASE_URL =
	import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export const httpClient = axios.create({
	baseURL: API_BASE_URL,
});

declare module "axios" {
	interface AxiosRequestConfig {
		skipAuthRefresh?: boolean;
	}
}

httpClient.defaults.paramsSerializer = {
	serialize: (params) => qs.stringify(params, { arrayFormat: "repeat" }),
};

export type WithMeta<T> = {
	items: T;
	meta: {
		total: number;
		page: number;
		limit: number;
		lastPage: number;
	};
};

export type ApiResponse<T> = Promise<AxiosResponse<T>>;
export type ApiResponseWithMeta<T> = Promise<AxiosResponse<WithMeta<T>>>;

export type RequestConfig<Params = undefined> = Params extends undefined
	? { config?: OriginalAxiosRequestConfig }
	: { params: Params; config?: OriginalAxiosRequestConfig };
