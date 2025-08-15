export type ContactSubject =
  | "general_inquiries"
  | "product_inquiries"
  | "technical_support"
  | "account_assistance"
  | "billing_payments"
  | "feedback_suggestions"
  | "other";

export interface SendContactUsForm {
  email: string;
  subject: ContactSubject;
  description: string;
}
