// Minimal type declarations to satisfy TypeScript until the proper package types are resolved
// These provide the signatures used by our forms (useForm generic + zodResolver)

declare module 'react-hook-form' {
  export function useForm<TFieldValues = Record<string, unknown>>(
    options?: unknown
  ): {
    register: (name: unknown) => unknown
    handleSubmit: (callback: (data: TFieldValues) => unknown) => (e?: unknown) => unknown
    formState: { errors: Record<string, unknown>; isSubmitting?: boolean }
  }
}

declare module '@hookform/resolvers/zod' {
  import type { ZodTypeAny } from 'zod'
  export function zodResolver(schema: ZodTypeAny): (values: unknown) => Promise<unknown> | unknown
}
