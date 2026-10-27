export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  website: string; // honeypot
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\-\s\d]{7,20}$/;

export function validateContact(v: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  if (!v.name.trim() || v.name.trim().length < 2) e.name = "Please enter your full name.";
  else if (v.name.length > 100) e.name = "Name is too long.";
  if (!EMAIL.test(v.email.trim())) e.email = "Please enter a valid work email.";
  if (v.phone.trim() && !PHONE.test(v.phone.trim())) e.phone = "Use digits, spaces and an optional + country code.";
  if (v.company.length > 120) e.company = "Company name is too long.";
  if (v.message.trim().length < 10) e.message = "Tell us a little more (at least 10 characters).";
  else if (v.message.length > 2000) e.message = "Please keep it under 2,000 characters.";
  return e;
}
