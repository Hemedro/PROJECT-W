"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { inquirySchema, type InquiryValues } from "./inquirySchema";

const defaultValues: InquiryValues = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  goals: "",
  timeline: "",
  budgetRange: "",
  scopeNotes: ""
};

export function ContactForm() {
  const form = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues
  });

  const onSubmit = form.handleSubmit(() => {
    form.reset(defaultValues);
  });

  return (
    <form id="inquiry-form" onSubmit={onSubmit} className="grid gap-5 rounded-[2rem] border border-[color:var(--color-border)] bg-white/[0.04] p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Your Name" error={form.formState.errors.name?.message}>
          <input {...form.register("name")} className={inputClasses} placeholder="Full name" />
        </Field>
        <Field label="Email" error={form.formState.errors.email?.message}>
          <input {...form.register("email")} className={inputClasses} placeholder="name@company.com" />
        </Field>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Company" error={form.formState.errors.company?.message}>
          <input {...form.register("company")} className={inputClasses} placeholder="Company name" />
        </Field>
        <Field label="Project Type" error={form.formState.errors.projectType?.message}>
          <input {...form.register("projectType")} className={inputClasses} placeholder="Launch site, redesign, product storytelling..." />
        </Field>
      </div>
      <Field label="Primary Goals" error={form.formState.errors.goals?.message}>
        <textarea {...form.register("goals")} className={`${inputClasses} min-h-36 resize-y`} placeholder="Describe what needs to change, what is at stake, and what success looks like." />
      </Field>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Timeline" error={form.formState.errors.timeline?.message}>
          <select {...form.register("timeline")} className={inputClasses} defaultValue="">
            <option value="" disabled>Select timeline</option>
            <option value="asap">As soon as possible</option>
            <option value="4-8-weeks">4-8 weeks</option>
            <option value="2-3-months">2-3 months</option>
            <option value="flexible">Flexible / exploring</option>
          </select>
        </Field>
        <Field label="Budget Range" error={form.formState.errors.budgetRange?.message}>
          <select {...form.register("budgetRange")} className={inputClasses} defaultValue="">
            <option value="" disabled>Select range</option>
            <option value="15-30k">$15k-$30k</option>
            <option value="30-60k">$30k-$60k</option>
            <option value="60k-plus">$60k+</option>
            <option value="tbd">Need guidance</option>
          </select>
        </Field>
      </div>
      <Field label="Scope Notes" error={form.formState.errors.scopeNotes?.message}>
        <textarea {...form.register("scopeNotes")} className={`${inputClasses} min-h-28 resize-y`} placeholder="Anything else we should know before the first conversation?" />
      </Field>
      <div className="flex flex-col gap-4 border-t border-[color:var(--color-border)] pt-6 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-sm leading-7 text-[color:var(--color-foreground-muted)]">
          We use this information to qualify fit and prepare a more useful first conversation. The current foundation resets locally and is ready for a CRM integration later.
        </p>
        <button type="submit" className="inline-flex items-center justify-center rounded-full bg-[color:var(--color-accent)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-background)] transition hover:bg-[color:var(--color-accent-strong)]">
          Submit Inquiry
        </button>
      </div>
    </form>
  );
}

const inputClasses =
  "w-full rounded-[1.25rem] border border-[color:var(--color-border)] bg-[color:var(--color-background-elevated)] px-4 py-3 text-base text-[color:var(--color-foreground)] outline-none transition placeholder:text-[color:var(--color-foreground-muted)] focus:border-[color:var(--color-accent)]";

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm uppercase tracking-[0.14em] text-[color:var(--color-foreground-muted)]">
      <span>{label}</span>
      {children}
      {error ? <span className="text-xs tracking-[0.08em] text-[color:var(--color-accent-strong)]">{error}</span> : null}
    </label>
  );
}
