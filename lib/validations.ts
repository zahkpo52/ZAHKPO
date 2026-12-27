import { z } from "zod";

/** Newsletter - email + honeypot. */
export const newsletterSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  // honeypot: real users never fill this
  website: z.string().optional(),
});
export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const contactTopics = [
  "General enquiry",
  "Free trial - 3 jobs",
  "Bookkeeping and VAT",
  "Year-end accounts and tax",
  "Payroll and CIS",
  "Dedicated team",
  "GDPR and assurance pack",
  "Careers",
] as const;

/** Contact form. */
export const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(80),
  lastName: z.string().min(1, "Last name is required").max(80),
  company: z.string().max(120).optional(),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  phone: z.string().max(40).optional(),
  topic: z.enum(contactTopics).optional(),
  message: z
    .string()
    .min(10, "Please add a little more detail (10+ characters)")
    .max(2000, "Message is too long"),
  consent: z
    .boolean()
    .refine((v) => v === true, { message: "Please accept the privacy policy to continue" }),
  // honeypot
  website: z.string().optional(),
});
export type ContactValues = z.infer<typeof contactSchema>;

/** PRACTICE / NEXT magazine request. */
export const magazineSchema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(120),
  firm: z.string().trim().min(1, "Please add your practice name").max(120),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  // Optional marketing consent: unticked by default, never required.
  updates: z.boolean(),
  // honeypot
  website: z.string().optional(),
});
export type MagazineValues = z.infer<typeof magazineSchema>;
