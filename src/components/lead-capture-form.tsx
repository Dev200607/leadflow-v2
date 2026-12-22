'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { leadFormSchema, type LeadFormInput } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, CheckCircle, AlertCircle, Sparkles, ArrowRight, Shield, Zap, Database, Clock } from 'lucide-react';

interface LeadCaptureFormProps {
  onSuccess?: () => void;
}

const features = [
  { icon: Zap, label: 'Instant capture', desc: 'Sub-100ms form submission' },
  { icon: Database, label: 'Auto-enrichment', desc: 'Company data + tech stack' },
  { icon: Shield, label: 'Smart scoring', desc: '0-100 qualification' },
  { icon: Clock, label: 'Real-time alerts', desc: 'Slack & email notifications' },
];

export function LeadCaptureForm({ onSuccess }: LeadCaptureFormProps) {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
  } = useForm<LeadFormInput>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      email: '',
      first_name: '',
      last_name: '',
      company: '',
      role: '',
      phone: '',
    },
  });

  const onSubmit = async (data: LeadFormInput) => {
    setSubmitStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit lead');
      }

      setSubmitStatus('success');
      reset();
      onSuccess?.();

      setTimeout(() => setSubmitStatus('idle'), 3000);
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong');
    }
  };

  return (
    <Card variant="glassStrong" className="w-full max-w-2xl mx-auto animate-in stagger-4">
      {/* Subtle top accent border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-t-2xl" />

      <CardHeader className="text-center pb-4 relative z-10">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-violet-500/20 border border-primary/20">
          <Sparkles className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight">Start Your Free Enrichment</CardTitle>
        <CardDescription className="text-muted-foreground/80 text-base max-w-lg mx-auto">
          Enter your work email and we'll enrich your profile with company data, tech stack &amp; funding info
        </CardDescription>
      </CardHeader>

      {/* Feature badges */}
      <div className="px-6 pb-4 grid grid-cols-2 gap-3 animate-in stagger-5">
        {features.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-secondary/50 border border-border/50 hover:border-border-strong transition-all">
              <div className="p-1.5 rounded-lg bg-primary/15">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-xs font-medium text-foreground">{feature.label}</p>
                <p className="text-[11px] text-muted-foreground">{feature.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <CardContent className="space-y-5 pt-0 relative z-10">
        {submitStatus === 'success' && (
          <div className="animate-in flex items-start gap-3 rounded-xl bg-success/10 p-4 border border-success/20">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success/20">
              <CheckCircle className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="font-medium text-success">Lead captured successfully!</p>
              <p className="text-sm text-success/80">Enrichment pipeline triggered. Check dashboard in a few seconds.</p>
            </div>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="animate-in flex items-start gap-3 rounded-xl bg-destructive/10 p-4 border border-destructive/20">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-destructive/20">
              <AlertCircle className="h-5 w-5 text-destructive" />
            </div>
            <p className="text-destructive">{errorMessage}</p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="First Name"
              placeholder="John"
              error={errors.first_name?.message}
              {...register('first_name')}
              disabled={submitStatus === 'submitting'}
              icon={<svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
            />
            <Input
              label="Last Name"
              placeholder="Doe"
              error={errors.last_name?.message}
              {...register('last_name')}
              disabled={submitStatus === 'submitting'}
              icon={<svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
            />
          </div>

          <Input
            label="Work Email"
            type="email"
            placeholder="john@company.com"
            error={errors.email?.message}
            {...register('email')}
            disabled={submitStatus === 'submitting'}
            icon={<svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
            hint="We'll use this to enrich your company data"
          />

          <Input
            label="Company"
            placeholder="Acme Inc."
            {...register('company')}
            disabled={submitStatus === 'submitting'}
            icon={<svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
          />

          <Input
            label="Role"
            placeholder="Senior Software Engineer"
            {...register('role')}
            disabled={submitStatus === 'submitting'}
            icon={<svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
          />

          <Input
            label="Phone (Optional)"
            type="tel"
            placeholder="+1 (555) 123-4567"
            {...register('phone')}
            disabled={submitStatus === 'submitting'}
            icon={<svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>}
          />

          <Button type="submit" className="w-full" size="xl" loading={submitStatus === 'submitting'} icon={<ArrowRight className="h-5 w-5" />} iconPosition="right">
            {submitStatus === 'submitting' ? 'Enriching...' : 'Enrich My Profile'}
          </Button>

          <p className="text-center text-xs text-muted-foreground/50">
            By submitting, you agree to our <a href="#" className="text-primary hover:underline">Privacy Policy</a> &amp; <a href="#" className="text-primary hover:underline">Terms of Service</a>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}