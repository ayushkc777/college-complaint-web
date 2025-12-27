import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid college email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  studentId: z.string().min(5, "Valid Student/Faculty ID is required"),
  email: z.string().email("Invalid email").endsWith(".edu", "Must be a .edu email"),
  password: z.string().min(8, "Password must be 8+ characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});