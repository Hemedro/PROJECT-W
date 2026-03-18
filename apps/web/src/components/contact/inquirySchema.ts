import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  company: z.string().min(2, "Please enter your company name."),
  projectType: z.string().min(2, "Tell us what kind of project this is."),
  goals: z.string().min(10, "Add a bit more context about the goals."),
  timeline: z.string().min(2, "Select a timeline."),
  budgetRange: z.string().min(2, "Select a budget range."),
  scopeNotes: z.string().optional()
});

export type InquiryValues = z.infer<typeof inquirySchema>;
