import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  subject: z.string().trim().max(150).default(""),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(3000),
  trap: z.string().max(200).default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
