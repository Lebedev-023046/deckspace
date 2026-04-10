import z from "zod";

export const deckSchema = z.object({
	title: z.string().min(1),
	description: z.string().optional(),
	isPublic: z.boolean(),
	tagIds: z.array(z.string()).optional(),
	coverImageUrl: z.string().optional(),
});

export type DeckFormSchema = z.input<typeof deckSchema>;
