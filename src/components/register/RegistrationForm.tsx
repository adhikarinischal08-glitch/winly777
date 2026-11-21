"use client";

import { useEffect, useState } from "react";
import {
  AtSign,
  Eye,
  EyeOff,
  Lock,
  LockKeyhole,
  Mail,
  Phone,
  User,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/winly-button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  registerSchema,
  type RegisterInput,
} from "@/lib/validation";
import { captureAndGetReferralCode } from "@/components/router";
import { PasswordStrength } from "./PasswordStrength";

/**
 * Returns the correct API base URL.
 * Automatically defaults to production URL on hosted non-localhost domains.
 */
function getApiBaseUrl(): string {
  if (typeof window !== "undefined" && !window.location.hostname.includes("localhost") && !window.location.hostname.includes("127.0.0.1")) {
    return "https://app-api.winly777.com/api/v1";
  }
  if (import.meta.env && import.meta.env.VITE_API_BASE) {
    return import.meta.env.VITE_API_BASE;
  }
  return "https://app-api.winly777.com/api/v1";
}

/** Helper to convert raw API error strings into user-friendly messages. */
function parseApiError(msg: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes("username")) return "This username is already taken. Please choose another.";
  if (lower.includes("email")) return "An account with this email already exists.";
  if (lower.includes("phone")) return "An account with this mobile number already exists.";
  if (lower.includes("referral")) return "The provided referral code is invalid or expired.";
  return msg || "Registration failed. Please check your information and try again.";
}

interface RegistrationFormProps {
  onSuccess: (username: string) => void;
  referralCode?: string;
}

const inputClassName =
  "h-11 border-gold/30 bg-surface-muted/70 text-foreground placeholder:text-muted-foreground/50 focus:border-gold focus:ring-1 focus:ring-gold/70";

const legalLinkClassName =
  "font-medium text-gold underline underline-offset-2 transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70";

function Field({
  id,
  label,
  icon: Icon,
  error,
  children,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
        {label}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function PasswordToggle({
  show,
  onToggle,
}: {
  show: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
      aria-label={show ? "Hide password" : "Show password"}
    >
      {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
    </button>
  );
}

export function RegistrationForm({
  onSuccess,
  referralCode,
}: RegistrationFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [legalDialog, setLegalDialog] = useState<"terms" | "privacy" | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formValues, setFormValues] = useState<RegisterInput>({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    terms: false as unknown as true,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof RegisterInput, string>>>({});

  const handleChange = (field: keyof RegisterInput, value: unknown) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const result = registerSchema.safeParse(formValues);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof RegisterInput, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof RegisterInput;
        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    const values = result.data;
    const activeReferralCode = referralCode || captureAndGetReferralCode() || undefined;

    // Split full name into firstName / lastName
    const nameParts = values.fullName.trim().split(/\s+/);
    const firstName = nameParts[0] ?? values.fullName;
    const lastName = nameParts.slice(1).join(" ") || firstName;

    // Build the API request body
    const body = {
      firstName,
      lastName,
      email: values.email,
      phoneNumber: values.phone,
      password: values.password,
      address: "",
      referralCode: activeReferralCode,
      username: values.username,
    };

    // Build the API endpoint URL
    const baseUrl = getApiBaseUrl();
    const endpoint = activeReferralCode
      ? `${baseUrl}/auth/register?referralCode=${encodeURIComponent(activeReferralCode)}`
      : `${baseUrl}/auth/register`;

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const json = await res.json().catch(() => null);
      const apiCode: number | undefined = json?.code;
      const apiMessage: string = json?.message ?? "";

      if (apiCode === 200 || res.ok) {
        onSuccess(values.username);
        return;
      }

      if (apiCode === 409 || apiCode === 422) {
        setServerError(parseApiError(apiMessage));
        return;
      }

      setServerError(parseApiError(apiMessage || `HTTP ${res.status}`));
    } catch {
      setServerError("Unable to connect to the server. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeRefBadge = referralCode || captureAndGetReferralCode();

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-surface-card p-5 shadow-[0_0_50px_rgba(0,0,0,0.5)] sm:p-6"
    >
      {serverError ? (
        <div
          role="alert"
          className="animate-in fade-in slide-in-from-top-1 mb-4 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive-foreground duration-300"
        >
          ⚠ {serverError}
        </div>
      ) : null}

      {/* Show referral badge if code is present */}
      {activeRefBadge ? (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-gold/30 bg-gold/5 px-4 py-2.5 text-xs text-gold">
          <span className="shrink-0">🎁</span>
          <span>
            Referral code applied:{" "}
            <span className="font-bold tracking-wider">{activeRefBadge}</span>
          </span>
        </div>
      ) : null}

      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            id="fullName"
            label="Full Name"
            icon={User}
            error={errors.fullName}
          >
            <Input
              id="fullName"
              type="text"
              placeholder="John Carter"
              autoComplete="name"
              autoCapitalize="words"
              value={formValues.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              className={inputClassName}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
            />
          </Field>

          <Field
            id="username"
            label="Username"
            icon={AtSign}
            error={errors.username}
          >
            <Input
              id="username"
              type="text"
              placeholder="johncarter"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              value={formValues.username}
              onChange={(e) => handleChange("username", e.target.value)}
              className={inputClassName}
              aria-invalid={Boolean(errors.username)}
              aria-describedby={errors.username ? "username-error" : undefined}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            id="email"
            label="Email Address"
            icon={Mail}
            error={errors.email}
          >
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              value={formValues.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className={inputClassName}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          </Field>

          <Field
            id="phone"
            label="Mobile Number"
            icon={Phone}
            error={errors.phone}
          >
            <Input
              id="phone"
              type="tel"
              placeholder="+1 555 000 1234"
              autoComplete="tel"
              value={formValues.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className={inputClassName}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
          </Field>
        </div>

        <Field
          id="password"
          label="Password"
          icon={Lock}
          error={errors.password}
        >
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password (min 6 chars)"
              autoComplete="new-password"
              value={formValues.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className={cn(inputClassName, "pr-12")}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
            <PasswordToggle
              show={showPassword}
              onToggle={() => setShowPassword((v) => !v)}
            />
          </div>
          <PasswordStrength password={formValues.password} />
        </Field>

        <Field
          id="confirmPassword"
          label="Confirm Password"
          icon={LockKeyhole}
          error={errors.confirmPassword}
        >
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              value={formValues.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              className={cn(inputClassName, "pr-12")}
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={
                errors.confirmPassword ? "confirmPassword-error" : undefined
              }
            />
            <PasswordToggle
              show={showConfirmPassword}
              onToggle={() => setShowConfirmPassword((v) => !v)}
            />
          </div>
        </Field>

        <div className="space-y-1.5 pt-1">
          <div className="flex items-start gap-2.5">
            <Checkbox
              id="terms"
              className="mt-0.5 size-5 border-border"
              checked={Boolean(formValues.terms)}
              onCheckedChange={(checked) => handleChange("terms", checked)}
              aria-invalid={Boolean(errors.terms)}
              aria-describedby={errors.terms ? "terms-error" : undefined}
            />
            <Label
              htmlFor="terms"
              className="text-xs font-normal leading-relaxed text-muted-foreground"
            >
              I agree to the{" "}
              <button
                type="button"
                onClick={() => setLegalDialog("terms")}
                className={legalLinkClassName}
              >
                Terms of Service
              </button>{" "}
              and{" "}
              <button
                type="button"
                onClick={() => setLegalDialog("privacy")}
                className={legalLinkClassName}
              >
                Privacy Policy
              </button>
              .
            </Label>
          </div>
          {errors.terms ? (
            <p id="terms-error" role="alert" className="text-xs text-destructive">
              {errors.terms}
            </p>
          ) : null}
        </div>

        <Button
          type="submit"
          size="xl"
          className="w-full"
          loading={isSubmitting}
        >
          {isSubmitting ? "Creating Account…" : "Create Account"}
        </Button>
      </div>

      {/* Legal dialogs */}
      <Dialog
        open={legalDialog === "terms"}
        onOpenChange={(open) => {
          if (!open) setLegalDialog(null);
        }}
      >
        <DialogContent className="max-h-[85dvh] overflow-y-auto border-border bg-surface-card sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gold">Terms of Service</DialogTitle>
            <DialogDescription>
              WINLY777 platform terms and conditions.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              WINLY777 is a games discovery and entertainment platform. By
              registering, you confirm you are of legal age to access gaming
              content in your jurisdiction.
            </p>
            <p>
              Users must provide accurate registration details and keep their
              account credentials secure. Accounts are personal and may not be
              transferred to another person.
            </p>
            <p>
              Misuse of the platform, including providing false information,
              may result in account suspension. WINLY777 reserves the right to
              update these terms at any time.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={legalDialog === "privacy"}
        onOpenChange={(open) => {
          if (!open) setLegalDialog(null);
        }}
      >
        <DialogContent className="max-h-[85dvh] overflow-y-auto border-border bg-surface-card sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gold">Privacy Policy</DialogTitle>
            <DialogDescription>
              How WINLY777 handles your personal information.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              WINLY777 collects only the details required to create your
              account: your name, username, email address, and mobile number. Passwords are stored securely and are never visible to
              anyone.
            </p>
            <p>
              Registration details are never sold or shared with third parties
              beyond what is strictly required to operate the platform.
            </p>
            <p>
              You may request deletion of your account and associated data at
              any time by contacting our support team.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </form>
  );
}
