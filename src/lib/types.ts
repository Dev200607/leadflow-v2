export interface Lead {
  id: string;
  created_at: string;
  updated_at: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  company: string | null;
  role: string | null;
  phone: string | null;
  source: string;
  status: LeadStatus;
  score: number;
  enrichment_data: EnrichmentData | null;
  enriched_at: string | null;
}

export type LeadStatus = 'new' | 'enriching' | 'enriched' | 'qualified' | 'disqualified' | 'contacted';

export interface EnrichmentData {
  company?: {
    name: string;
    domain: string;
    industry: string;
    size: string;
    location: string;
    linkedin: string;
    logo: string;
  };
  person?: {
    name: string;
    title: string;
    linkedin: string;
    twitter: string;
    location: string;
  };
  tech_stack?: string[];
  funding?: {
    raised: string;
    stage: string;
    investors: string[];
  };
}

export interface LeadFormData {
  email: string;
  first_name: string;
  last_name: string;
  company: string;
  role: string;
  phone: string;
}

export interface LeadFilters {
  status?: LeadStatus;
  search?: string;
  minScore?: number;
  maxScore?: number;
  page?: number;
  limit?: number;
}

export interface LeadsResponse {
  leads: Lead[];
  total: number;
  page: number;
  limit: number;
}