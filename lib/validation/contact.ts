import { z } from "zod";
import { services } from "@/lib/services";

const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]];

/** Shared by the contact form (client) and /api/contact (server). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z.string().trim().max(200).pipe(z.email("Please enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .regex(/^[+()\d\s-]*$/, "Use digits, spaces and + ( ) - only."),
  service: z.enum(serviceSlugs, { message: "Please choose a service." }),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more (at least 20 characters).")
    .max(5000, "Message is too long (5,000 characters max)."),
  /** Honeypot: hidden from people, so any value means a bot filled it in (checked in the API route). */
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
