"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeClosed } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { registerStudent, resendVerificationCode, verifyEmail } from "@/features/auth/auth.api";
import { normalizeApiError } from "@/lib/api/api-error";

const formSchema = z
  .object({
    name: z.string().trim().min(1, { message: "Please enter your name." }),
    email: z.email({ message: "Please enter a valid email address." }),
    password: z.string().min(8, { message: "Password must be at least 8 characters." }),
    confirmPassword: z.string().min(8, { message: "Confirm Password must be at least 8 characters." }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

const verificationSchema = z.object({
  code: z.string().regex(/^\d{4}$/, "Enter the 4-digit code from your email."),
});

export function RegisterForm() {
  const router = useRouter();
  const [verificationEmail, setVerificationEmail] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      const response = await registerStudent(data);
      setVerificationEmail(data.email);
      toast.success(response.message);
    } catch (error: unknown) {
      const apiError = normalizeApiError(error);
      for (const field of ["name", "email", "password", "confirmPassword"] as const) {
        const message = apiError.fieldErrors[field];
        if (message) form.setError(field, { type: "server", message });
      }
      toast.error(apiError.message);
    }
  }

  if (verificationEmail) {
    return <EmailVerificationForm email={verificationEmail} onVerified={() => router.replace("/auth/login")} />;
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 p-5 sm:p-0">
      <FieldGroup className="gap-4">
        {/* Name */}
        <Controller
          control={form.control}
          name="name"
          render={({ field, fieldState }) => (
            <Field className="gap-1.5" data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="register-name">Full Name</FieldLabel>
              <Input
                {...field}
                id="register-name"
                type="text"
                placeholder="Alex Morgan"
                autoComplete="name"
                aria-invalid={fieldState.invalid}
                className="h-[45px]"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        {/* Email */}
        <Controller
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <Field className="gap-1.5" data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="register-email">Email Address</FieldLabel>
              <Input
                {...field}
                id="register-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={fieldState.invalid}
                className="h-[45px]"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        {/* Password */}
        <Controller
          control={form.control}
          name="password"
          render={({ field, fieldState }) => (
            <Field className="gap-1.5" data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="register-password">Password</FieldLabel>

              <div className="relative">
                <Input
                  {...field}
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Choose a password"
                  autoComplete="new-password"
                  aria-invalid={fieldState.invalid}
                  className="h-[45px] pr-11"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <Eye className="size-5" /> : <EyeClosed className="size-5" />}
                </button>
              </div>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        {/* Confirm Password */}
        <Controller
          control={form.control}
          name="confirmPassword"
          render={({ field, fieldState }) => (
            <Field className="gap-1.5" data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="register-confirm-password">Confirm Password</FieldLabel>

              <div className="relative">
                <Input
                  {...field}
                  id="register-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  aria-invalid={fieldState.invalid}
                  className="h-[45px] pr-11"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  aria-pressed={showConfirmPassword}
                >
                  {showConfirmPassword ? <Eye className="size-5" /> : <EyeClosed className="size-5" />}
                </button>
              </div>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      <Button className="mt-4 h-[45px] w-full" type="submit" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Creating account…" : "Register"}
      </Button>
    </form>
  );
}

function EmailVerificationForm({ email, onVerified }: Readonly<{ email: string; onVerified: () => void }>) {
  const [isResending, setIsResending] = useState(false);
  const form = useForm<z.infer<typeof verificationSchema>>({
    resolver: zodResolver(verificationSchema),
    defaultValues: { code: "" },
  });

  async function onSubmit({ code }: z.infer<typeof verificationSchema>) {
    try {
      const response = await verifyEmail({ email, code });
      toast.success(response.message);
      onVerified();
    } catch (error: unknown) {
      const apiError = normalizeApiError(error);
      const codeError = apiError.fieldErrors.code;
      if (codeError) form.setError("code", { type: "server", message: codeError });
      toast.error(apiError.message);
    }
  }

  async function handleResend() {
    setIsResending(true);
    try {
      const response = await resendVerificationCode({ email });
      toast.success(response.message);
    } catch (error: unknown) {
      toast.error(normalizeApiError(error).message);
    } finally {
      setIsResending(false);
    }
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 p-5 sm:p-0">
      <FieldGroup className="gap-4">
        <Controller
          control={form.control}
          name="code"
          render={({ field, fieldState }) => (
            <Field className="gap-1.5" data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="verification-code">Email verification code</FieldLabel>
              <Input
                {...field}
                id="verification-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={4}
                placeholder="0000"
                aria-invalid={fieldState.invalid}
                className="h-[45px]"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      <Button className="h-[45px] w-full" type="submit" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Verifying…" : "Verify email"}
      </Button>
      <Button
        className="w-full"
        type="button"
        variant="ghost"
        disabled={isResending}
        onClick={() => void handleResend()}
      >
        {isResending ? "Sending…" : `Resend code to ${email}`}
      </Button>
    </form>
  );
}
