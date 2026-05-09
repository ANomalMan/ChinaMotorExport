"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
        <div className="text-4xl">✅</div>
        <h2 className="mt-3 text-xl font-semibold text-white">
          Thanks — we&apos;ve received your enquiry.
        </h2>
        <p className="mt-2 text-slate-300">
          Our export desk will reply to your email within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-lg border border-ink-700 bg-ink-800 p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      <div className="md:col-span-2">
        <h2 className="text-xl font-semibold text-white">Send an enquiry</h2>
        <p className="text-sm text-slate-400 mt-1">
          Required fields are marked with *
        </p>
      </div>

      <Field label="Full name *" required>
        <input required className="input-dark" name="name" />
      </Field>
      <Field label="Email *" required>
        <input required type="email" className="input-dark" name="email" />
      </Field>
      <Field label="WhatsApp / phone">
        <input className="input-dark" name="phone" placeholder="+254 ..." />
      </Field>
      <Field label="Destination port / country">
        <input className="input-dark" name="dest" placeholder="Mombasa, KE" />
      </Field>
      <Field label="What are you looking for? *" full required>
        <textarea
          required
          className="input-dark min-h-32"
          name="msg"
          placeholder="Brand, model, year, budget range, quantity..."
        />
      </Field>

      <div className="md:col-span-2 flex items-center justify-between mt-2">
        <p className="text-xs text-slate-500">
          We&apos;ll never share your contact details.
        </p>
        <button type="submit" className="btn-primary">
          Send enquiry
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
  required?: boolean;
}) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="block text-xs text-slate-400 mb-1">{label}</span>
      {children}
    </label>
  );
}
