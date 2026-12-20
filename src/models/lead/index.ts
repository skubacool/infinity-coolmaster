/** Row payload for the `leads` table (see worker/schema.sql). */
export interface LeadPayload {
  company_name: string;
  contact_person: string;
  email: string;
  phone: string;
  /** Optional LINE ID, so sales can follow up on LINE. */
  line_id?: string;
  /** Approximate current monthly electricity bill (free-form / range label). */
  current_bill: string;
  industry: string;
  status: string;
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'won' | 'lost';
