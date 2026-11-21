import { z } from "zod";

/**
 * Shared registration validation schema.
 * Used by the client registration form (Zod).
 */
export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Full name must be at least 2 characters.")
      .max(80),
    username: z
      .string()
      .trim()
      .min(4, "Username must be at least 4 characters.")
      .max(24)
      .regex(
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers and underscores."
      ),
    email: z.string().trim().email("Enter a valid email address.").max(120),
    phone: z
      .string()
      .trim()
      .min(7, "Enter a valid mobile number.")
      .max(20)
      .regex(/^[+0-9()\-\s]+$/, "Enter a valid mobile number."),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters.")
      .max(72),
    confirmPassword: z.string().min(1, "Confirm your password."),
    terms: z.literal(true, {
      message: "You must accept the Terms of Service and Privacy Policy.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type RegisterInput = z.infer<typeof registerSchema>;

/** Countries offered in the registration form (alphabetical, "Other" last). */
export const COUNTRIES: string[] = [
  "Australia",
  "Austria",
  "Belgium",
  "Brazil",
  "Canada",
  "Denmark",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "India",
  "Ireland",
  "Italy",
  "Japan",
  "Malaysia",
  "Mexico",
  "Netherlands",
  "New Zealand",
  "Norway",
  "Philippines",
  "Poland",
  "Portugal",
  "Singapore",
  "South Africa",
  "South Korea",
  "Spain",
  "Sweden",
  "Switzerland",
  "Thailand",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Vietnam",
  "Other",
];
