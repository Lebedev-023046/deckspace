import type { components } from "@/shared/dto/dtos";

export type User = components["schemas"]["UserProfileDto"];

export type Session = {
	user: User | null;
	token: string | null;
};
