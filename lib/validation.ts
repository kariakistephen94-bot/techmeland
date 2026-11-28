/**
 * Validation shared by the browser forms and the API routes, so the
 * rules users see are exactly the rules the server enforces.
 */

export type Errors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\-.\s\d]{7,24}$/;

const clean = (v: unknown, max: number) =>
  (typeof v === "string" ? v : "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);

export type QuoteInput = {
  name: string;
  organization: string;
  email: string;
  phone: string;
  product: string;
  quantity: string;
  requirements: string;
};

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export function normalizeQuote(raw: Record<string, unknown>): QuoteInput {
  return {
    name: clean(raw.name, 120),
    organization: clean(raw.organization, 160),
    email: clean(raw.email, 160).toLowerCase(),
    phone: clean(raw.phone, 24),
    product: clean(raw.product, 160),
    quantity: clean(String(raw.quantity ?? ""), 8),
    requirements: clean(raw.requirements, 2000),
  };
}

export function validateQuote(v: QuoteInput): Errors {
  const e: Errors = {};
  if (v.name.length < 2) e.name = "Please enter your full name.";
  if (v.organization.length < 2) e.organization = "Please enter your organization or hospital name.";
  if (!EMAIL.test(v.email)) e.email = "Please enter a valid email address.";
  if (!PHONE.test(v.phone)) e.phone = "Please enter a valid phone number, including area code.";
  if (!v.product) e.product = "Please choose the product you are interested in.";
  const q = Number(v.quantity);
  if (!/^\d+$/.test(v.quantity) || q < 1 || q > 100000) e.quantity = "Enter a quantity of 1 or more.";
  return e;
}

export function normalizeContact(raw: Record<string, unknown>): ContactInput {
  return {
    name: clean(raw.name, 120),
    email: clean(raw.email, 160).toLowerCase(),
    phone: clean(raw.phone, 24),
    subject: clean(raw.subject, 160),
    message: clean(raw.message, 2000),
  };
}

export function validateContact(v: ContactInput): Errors {
  const e: Errors = {};
  if (v.name.length < 2) e.name = "Please enter your full name.";
  if (!EMAIL.test(v.email)) e.email = "Please enter a valid email address.";
  if (v.phone && !PHONE.test(v.phone)) e.phone = "Please enter a valid phone number, or leave this blank.";
  if (v.message.length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  return e;
}
