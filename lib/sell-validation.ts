// Validation rules for the sell form.

export const LIMITS = {
  cards: { min: 10, max: 1800 },
  contact: { min: 3, max: 200 },
  name: { max: 100 },
} as const;

export interface SellSubmission {
  cards: string;
  contact: string;
  name?: string;
  // honeypot field hidden from humans, anything in it came from a bot
  website?: string;
}

export type SellErrors = Partial<Record<"cards" | "contact" | "name", string>>;

export function validateSubmission(data: SellSubmission): SellErrors {
  const errors: SellErrors = {};

  const cards = data.cards?.trim() ?? "";
  if (cards.length < LIMITS.cards.min) {
    errors.cards = "Tell us a bit more about what you're selling.";
  } else if (cards.length > LIMITS.cards.max) {
    errors.cards = `Please keep this under ${LIMITS.cards.max} characters.`;
  }

  const contact = data.contact?.trim() ?? "";
  if (contact.length < LIMITS.contact.min) {
    errors.contact = "We need a way to get back to you.";
  } else if (contact.length > LIMITS.contact.max) {
    errors.contact = `Please keep this under ${LIMITS.contact.max} characters.`;
  }

  const name = data.name?.trim() ?? "";
  if (name.length > LIMITS.name.max) {
    errors.name = `Please keep this under ${LIMITS.name.max} characters.`;
  }

  return errors;
}