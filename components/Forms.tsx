"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { categories, type Product } from "@/lib/data";
import {
  normalizeContact,
  normalizeQuote,
  validateContact,
  validateQuote,
  type Errors,
} from "@/lib/validation";
import Icon from "./Icon";

type Status = "idle" | "submitting" | "success" | "error";
type Result = { reference: string; placeholder: boolean };

/* ---------- Building blocks ---------- */

function Field({
  label,
  name,
  error,
  hint,
  optional,
  wide,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  wide?: boolean;
  children: (props: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
}) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={`field${wide ? " field--wide" : ""}${error ? " has-error" : ""}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="field__opt">Optional</span>}
      </label>
      {children({ id, name, "aria-invalid": !!error, "aria-describedby": describedBy })}
      {error ? (
        <p className="field__error" id={`${id}-err`} role="alert">
          <Icon name="alert" size={15} />
          {error}
        </p>
      ) : (
        hint && (
          <p className="field__hint" id={`${id}-hint`}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}

/** Hidden field real users never fill in; bots usually do. */
function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Leave this field empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

function SuccessPanel({ title, result, onReset, children }: { title: string; result: Result; onReset: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  // Bring the confirmation into view; the form above it was much taller.
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, []);

  return (
    <div ref={ref} className="formstate formstate--success" role="status" tabIndex={-1}>
      <span className="formstate__icon">
        <Icon name="check" size={26} />
      </span>
      <h3>{title}</h3>
      <p>{children}</p>
      <p className="formstate__ref">
        Reference <strong>{result.reference}</strong>
      </p>
      {result.placeholder && (
        <p className="formstate__dev">
          Development notice: no delivery endpoint is connected yet, so this submission was validated and logged on the
          server only. See <code>.env.example</code> to connect the dashboard.
        </p>
      )}
      <div className="formstate__actions">
        <button type="button" className="btn btn--secondary" onClick={onReset}>
          <span>Send another</span>
        </button>
        <Link href="/products" className="textlink">
          <span>Continue browsing</span>
          <Icon name="arrow" size={16} />
        </Link>
      </div>
    </div>
  );
}

async function post(url: string, body: object): Promise<{ ok: true; result: Result } | { ok: false; errors?: Errors; message: string }> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) return { ok: true, result: { reference: data.reference, placeholder: !!data.placeholder } };
    return { ok: false, errors: data.errors, message: data.message || "We couldn't send your request. Please try again." };
  } catch {
    return { ok: false, message: "We couldn't reach the server. Check your connection and try again." };
  }
}

function focusFirstError(form: HTMLFormElement | null) {
  requestAnimationFrame(() => form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}

/* ---------- Quote request ---------- */

const emptyQuote = { name: "", organization: "", email: "", phone: "", product: "", quantity: "1", requirements: "" };

/** Only what the list needs, so the page doesn't carry the whole catalogue. */
export type QuoteOption = Pick<Product, "slug" | "name" | "category">;

export function QuoteForm({ products, defaultProduct = "", compact = false }: { products: QuoteOption[]; defaultProduct?: string; compact?: boolean }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState({ ...emptyQuote, product: defaultProduct });
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const set = (key: keyof typeof emptyQuote) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = normalizeQuote(values);
    const found = validateQuote(clean);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("idle");
      focusFirstError(formRef.current);
      return;
    }
    setStatus("submitting");
    setMessage("");
    const res = await post("/api/quote", { ...clean, website: trap });
    if (res.ok) {
      setResult(res.result);
      setStatus("success");
    } else {
      if (res.errors) {
        setErrors(res.errors);
        focusFirstError(formRef.current);
      }
      setMessage(res.message);
      setStatus("error");
    }
  };

  if (status === "success" && result) {
    return (
      <SuccessPanel
        title="Quote request received"
        result={result}
        onReset={() => {
          setValues({ ...emptyQuote, product: defaultProduct });
          setResult(null);
          setStatus("idle");
        }}
      >
        Thank you, {values.name.split(" ")[0]}. Our team will review your requirements and reply to {values.email} with
        availability and a tailored quotation.
      </SuccessPanel>
    );
  }

  return (
    <form ref={formRef} className={`form${compact ? " form--compact" : ""}`} onSubmit={onSubmit} noValidate>
      <div className="form__grid">
        <Field label="Full name" name="name" error={errors.name}>
          {(p) => <input {...p} type="text" autoComplete="name" value={values.name} onChange={set("name")} required />}
        </Field>
        <Field label="Hospital or organisation" name="organization" error={errors.organization}>
          {(p) => <input {...p} type="text" autoComplete="organization" value={values.organization} onChange={set("organization")} required />}
        </Field>
        <Field label="Email" name="email" error={errors.email}>
          {(p) => <input {...p} type="email" autoComplete="email" inputMode="email" value={values.email} onChange={set("email")} required />}
        </Field>
        <Field label="Phone number" name="phone" error={errors.phone}>
          {(p) => <input {...p} type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set("phone")} required />}
        </Field>
        <Field label="Equipment" name="product" error={errors.product}>
          {(p) => (
            <select {...p} value={values.product} onChange={set("product")} required>
              <option value="">Select a product</option>
              {[...categories, { slug: "", name: "Other equipment" }].map((c) => {
                const items = products.filter((pr) => pr.category === c.slug);
                return items.length > 0 && (
                  <optgroup key={c.slug} label={c.name}>
                    {items.map((pr) => <option key={pr.slug} value={pr.slug}>{pr.name}</option>)}
                  </optgroup>
                );
              })}
              <option value="multiple">Several products</option>
              <option value="other">Something not listed</option>
            </select>
          )}
        </Field>
        <Field label="Quantity" name="quantity" error={errors.quantity}>
          {(p) => <input {...p} type="number" min={1} step={1} inputMode="numeric" value={values.quantity} onChange={set("quantity")} required />}
        </Field>
        <Field
          label="Additional requirements"
          name="requirements"
          optional
          wide
          hint="Delivery location, timeline, preferred configuration, installation or training needs."
        >
          {(p) => <textarea {...p} rows={compact ? 3 : 5} maxLength={2000} value={values.requirements} onChange={set("requirements")} />}
        </Field>
      </div>

      <Honeypot value={trap} onChange={setTrap} />

      {status === "error" && (
        <p className="form__alert" role="alert">
          <Icon name="alert" size={18} />
          {message}
        </p>
      )}

      <div className="form__foot">
        <button type="submit" className="btn btn--primary" disabled={status === "submitting"}>
          <span>{status === "submitting" ? "Sending request…" : "Send request"}</span>
          {status === "submitting" ? <span className="spinner" aria-hidden="true" /> : <Icon name="arrow" size={18} className="btn__icon" />}
        </button>
        <p className="form__note">We only use these details to respond to your request.</p>
      </div>
    </form>
  );
}

/* ---------- General contact ---------- */

const emptyContact = { name: "", email: "", phone: "", subject: "", message: "" };

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(emptyContact);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const set = (key: keyof typeof emptyContact) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = normalizeContact(values);
    const found = validateContact(clean);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("idle");
      focusFirstError(formRef.current);
      return;
    }
    setStatus("submitting");
    setMessage("");
    const res = await post("/api/contact", { ...clean, website: trap });
    if (res.ok) {
      setResult(res.result);
      setStatus("success");
    } else {
      if (res.errors) {
        setErrors(res.errors);
        focusFirstError(formRef.current);
      }
      setMessage(res.message);
      setStatus("error");
    }
  };

  if (status === "success" && result) {
    return (
      <SuccessPanel
        title="Message sent"
        result={result}
        onReset={() => {
          setValues(emptyContact);
          setResult(null);
          setStatus("idle");
        }}
      >
        Thank you, {values.name.split(" ")[0]}. A member of the Techmeland team will reply to {values.email}.
      </SuccessPanel>
    );
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      <div className="form__grid">
        <Field label="Full name" name="name" error={errors.name}>
          {(p) => <input {...p} type="text" autoComplete="name" value={values.name} onChange={set("name")} required />}
        </Field>
        <Field label="Email" name="email" error={errors.email}>
          {(p) => <input {...p} type="email" autoComplete="email" inputMode="email" value={values.email} onChange={set("email")} required />}
        </Field>
        <Field label="Phone number" name="phone" error={errors.phone} optional>
          {(p) => <input {...p} type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set("phone")} />}
        </Field>
        <Field label="Subject" name="subject" optional>
          {(p) => (
            <select {...p} value={values.subject} onChange={set("subject")}>
              <option value="">General enquiry</option>
              <option value="Product information">Product information</option>
              <option value="Equipping a facility">Equipping a facility</option>
              <option value="Existing order or delivery">Existing order or delivery</option>
              <option value="Partnership">Partnership</option>
            </select>
          )}
        </Field>
        <Field label="How can we help?" name="message" error={errors.message} wide>
          {(p) => <textarea {...p} rows={6} maxLength={2000} value={values.message} onChange={set("message")} required />}
        </Field>
      </div>

      <Honeypot value={trap} onChange={setTrap} />

      {status === "error" && (
        <p className="form__alert" role="alert">
          <Icon name="alert" size={18} />
          {message}
        </p>
      )}

      <div className="form__foot">
        <button type="submit" className="btn btn--primary" disabled={status === "submitting"}>
          <span>{status === "submitting" ? "Sending…" : "Send message"}</span>
          {status === "submitting" ? <span className="spinner" aria-hidden="true" /> : <Icon name="arrow" size={18} className="btn__icon" />}
        </button>
        <p className="form__note">We only use these details to respond to your enquiry.</p>
      </div>
    </form>
  );
}
