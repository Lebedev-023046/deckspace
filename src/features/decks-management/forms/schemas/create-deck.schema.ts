import z from "zod";

export const createDeckSchema = z.object({
	title: z.string().min(1),
	description: z.string().optional(),
	isPublic: z.boolean(),
	tagIds: z.array(z.string()).optional(),
	coverImgUrl: z.string().optional(),
});

export type CreateDeckFormInput = z.input<typeof createDeckSchema>;
export type CreateDeckFormOutput = z.output<typeof createDeckSchema>;
