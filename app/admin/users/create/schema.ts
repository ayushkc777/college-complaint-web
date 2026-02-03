import z from "zod";

export const createUserSchema = z
  .object({
    firstName: z.string().min(2, { message: "Minimum 2 characters" }),
    lastName: z.string().min(2, { message: "Minimum 2 characters" }),
    email: z.email({ message: "Enter a valid email" }),
    username: z.string().min(3, { message: "Minimum 3 characters" }),
    password: z.string().min(6, { message: "Minimum 6 characters" }),
    confirmPassword: z.string().min(6, { message: "Minimum 6 characters" }),
    role: z.enum(["user", "admin"]),
    image: z.any().optional(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type CreateUserData = z.infer<typeof createUserSchema>;
