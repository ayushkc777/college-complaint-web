"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { createUserSchema, CreateUserData } from "./schema";
import { createAdminUser } from "@/lib/api/admin";

export default function AdminUserCreatePage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateUserData>({
    resolver: zodResolver(createUserSchema),
    mode: "onSubmit",
    defaultValues: {
      role: "user",
    },
  });

  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const submit = async (values: CreateUserData) => {
    setError(null);
    setSuccess(null);

    startTransition(async () => {
      try {
        const formData = new FormData();
        formData.append("firstName", values.firstName);
        formData.append("lastName", values.lastName);
        formData.append("email", values.email);
        formData.append("username", values.username);
        formData.append("password", values.password);
        formData.append("confirmPassword", values.confirmPassword);
        formData.append("role", values.role);

        const imageFile = values.image?.[0];
        if (imageFile) {
          formData.append("image", imageFile);
        }

        const response = await createAdminUser(formData);
        if (!response.success) {
          throw new Error(response.message || "Create user failed");
        }
        setSuccess("User created successfully.");
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Create user failed");
      }
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-blue-400">
          New profile
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Create a User
        </h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
          This form posts to <span className="font-semibold">/api/admin/users</span>{" "}
          using FormData (multer).
        </p>
      </div>

      <form
        onSubmit={handleSubmit(submit)}
        className="grid gap-5 md:grid-cols-2"
      >
        {error && (
          <p className="md:col-span-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}
        {success && (
          <p className="md:col-span-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {success}
          </p>
        )}

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>First name</span>
          <input
            className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            placeholder="Asha"
            {...register("firstName")}
          />
          {errors.firstName?.message && (
            <p className="text-xs text-red-600">{errors.firstName.message}</p>
          )}
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Last name</span>
          <input
            className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            placeholder="Kumar"
            {...register("lastName")}
          />
          {errors.lastName?.message && (
            <p className="text-xs text-red-600">{errors.lastName.message}</p>
          )}
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Email</span>
          <input
            type="email"
            className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            placeholder="asha@campus.edu"
            {...register("email")}
          />
          {errors.email?.message && (
            <p className="text-xs text-red-600">{errors.email.message}</p>
          )}
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Username</span>
          <input
            className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            placeholder="asha.k"
            {...register("username")}
          />
          {errors.username?.message && (
            <p className="text-xs text-red-600">{errors.username.message}</p>
          )}
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Password</span>
          <input
            type="password"
            className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            placeholder="••••••"
            {...register("password")}
          />
          {errors.password?.message && (
            <p className="text-xs text-red-600">{errors.password.message}</p>
          )}
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Confirm password</span>
          <input
            type="password"
            className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            placeholder="••••••"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword?.message && (
            <p className="text-xs text-red-600">
              {errors.confirmPassword.message}
            </p>
          )}
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Role</span>
          <select
            className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            {...register("role")}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          {errors.role?.message && (
            <p className="text-xs text-red-600">{errors.role.message}</p>
          )}
        </label>

        <label className="md:col-span-2 space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Profile image (optional)</span>
          <input
            type="file"
            accept="image/*"
            className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            {...register("image")}
          />
        </label>

        <div className="md:col-span-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting || pending}
            className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {isSubmitting || pending ? "Creating..." : "Create user"}
          </button>
          <button
            type="reset"
            className="inline-flex h-11 items-center justify-center rounded-full border border-blue-100 bg-white px-6 text-sm font-semibold text-blue-600 transition hover:border-blue-200 hover:text-blue-700"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
