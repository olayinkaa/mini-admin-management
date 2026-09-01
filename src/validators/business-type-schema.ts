import z from "zod";

export const BusinessTypeSchema = z.object({
    type: z.string().min(1, "Business type is required"),
    description: z.string().min(1, "Business description is required"),
});

export type BusinessTypeInputs = z.infer<typeof BusinessTypeSchema>;
