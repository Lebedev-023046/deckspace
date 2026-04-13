import z from "zod";

export const deckSchema = z.object({
	title: z
		.string()
		.min(1, {
			message: "Title is required",
		})
		.max(120, {
			message: "Title must be 120 characters or less",
		}),
	description: z.string().optional(),
	isPublic: z.boolean(),
	tagIds: z.array(z.string()).optional(),
	coverImageUrl: z.string(),
});

export type DeckFormSchema = z.input<typeof deckSchema>;
