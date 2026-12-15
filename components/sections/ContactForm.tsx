"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormField, inputStyles } from "@/components/ui/FormField";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";
import { services } from "@/lib/services";

type Status = "idle" | "success" | "error";

const defaultValues: ContactInput = {
  name: "",
  email: "",
  phone: "",
  service: "" as ContactInput["service"],
  message: "",
  website: "",
};

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema), defaultValues });

  const onSubmit = async (data: ContactInput) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body: { message?: string } = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.message ?? "Something went wrong. Please try again.");
      reset(defaultValues);
      setStatus("success");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="mt-8 border-t border-foreground pt-8">
        <CheckCircle2 className="size-8 text-accent-text" aria-hidden />
        <p className="mt-4 text-2xl font-semibold">Thanks. We&rsquo;ve got your message.</p>
        <p className="mt-1 text-muted">We&rsquo;ll get back to you within two business days.</p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  // aria attributes that link a control to its error message.
  const describe = (field: keyof ContactInput) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 grid gap-6 sm:grid-cols-2">
      <FormField id="name" label="Name" error={errors.name?.message}>
        <input id="name" autoComplete="name" className={inputStyles} {...describe("name")} {...register("name")} />
      </FormField>

      <FormField id="email" label="Email" error={errors.email?.message}>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className={inputStyles}
          {...describe("email")}
          {...register("email")}
        />
      </FormField>

      <FormField id="phone" label="Phone" optional error={errors.phone?.message}>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          className={inputStyles}
          {...describe("phone")}
          {...register("phone")}
        />
      </FormField>

      <FormField id="service" label="Service you're interested in" error={errors.service?.message}>
        <select id="service" className={inputStyles} {...describe("service")} {...register("service")}>
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
      </FormField>

      <div className="sm:col-span-2">
        <FormField id="message" label="Message" error={errors.message?.message}>
          <textarea
            id="message"
            rows={6}
            className={inputStyles}
            placeholder="What are you looking to build, and by when?"
            {...describe("message")}
            {...register("message")}
          />
        </FormField>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="flex items-center gap-2 border border-brand-red px-4 py-3 text-sm font-medium sm:col-span-2"
        >
          <AlertCircle className="size-4 shrink-0 text-brand-red" aria-hidden />
          {serverError}
        </p>
      )}

      <div className="sm:col-span-2">
        <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {isSubmitting ? "Sending…" : "Send message"}
        </Button>
        <p className="mt-3 text-xs text-muted">
          By submitting you agree to our{" "}
          <a href="/privacy-policy" className="underline hover:text-accent-text">
            privacy policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}
