export interface EmailData {
  id: string;
  subject: string;
  to: string[];
  cc: string[];
  bcc: string[];
  body: string;
  html: string;
  timestamp: number;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  html: string;
}
