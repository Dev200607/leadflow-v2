import { z } from 'zod';

export const leadFormSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  first_name: z.string().min(1, 'First name is required').max(50),
  last_name: z.string().min(1, 'Last name is required').max(50),
  company: z.string().max(100).optional(),
  role: z.string().max(100).optional(),
  phone: z.string().max(20).optional(),
});

export type LeadFormInput = z.infer<typeof leadFormSchema>;

export const leadFiltersSchema = z.object({
  status: z.enum(['new', 'enriching', 'enriched', 'qualified', 'disqualified', 'contacted']).optional(),
  search: z.string().optional(),
  minScore: z.number().min(0).max(100).optional(),
  maxScore: z.number().min(0).max(100).optional(),
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(25),
});

export type LeadFiltersInput = z.infer<typeof leadFiltersSchema>;