import { z } from "zod";

export const appointmentSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .regex(/^[0-9+\-\s()]+$/, "Use numbers and standard phone symbols only."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  serviceCategory: z.enum(
    [
      "Radiology & Imaging Services",
      "Cardiac & Neurological Services",
      "Laboratory Services",
      "General Medical Screening",
    ],
    { message: "Please select a diagnostic service category." }
  ),
  preferredDate: z.string().min(1, "Please select a preferred date."),
  preferredTime: z.string().min(1, "Please select a preferred time window."),
  message: z
    .string()
    .trim()
    .max(500, "Keep notes under 500 characters.")
    .optional()
    .or(z.literal("")),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;
