'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mail, AlertCircle, CheckCircle, Loader2, Sparkles, Lock, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/components/auth-provider';
import { useState } from 'react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn, loading: authLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const redirectTo = searchParams.get('redirectTo') || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    setMessage('');

    const { error } = await signIn(email);

    if (error) {
      setStatus('error');
      setMessage(error.message);
    } else {
      setStatus('success');
      setMessage('Check your email for the magic link!');
      setTimeout(() => router.push(redirectTo), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden px-4">
      {/* Background decorative elements */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[120px] animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-500/10 blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <Card variant="glassStrong" className="w-full max-w-md relative z-10 animate-in">
        {/* Top accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-violet-500/20 border border-primary/20">
            <Lock className="h-7 w-7 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">Welcome Back</CardTitle>
          <CardDescription className="text-muted-foreground/70">
            Enter your email to receive a magic link and access your dashboard
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {status === 'success' && (
            <div className="animate-in flex items-start gap-3 rounded-xl bg-emerald-500/10 p-4 border border-emerald-500/20">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/20">
                <CheckCircle className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="font-medium text-emerald-400">Magic link sent!</p>
                <p className="text-sm text-emerald-400/80">{message}</p>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="animate-in flex items-start gap-3 rounded-xl bg-destructive/10 p-4 border border-destructive/20">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-destructive/20">
                <AlertCircle className="h-5 w-5 text-destructive" />
              </div>
              <p className="text-destructive">{message}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === 'loading' || authLoading}
              required
              icon={<Mail className="h-4 w-4" />}
              hint="We'll send a secure magic link to this address"
            />

            <Button type="submit" className="w-full" size="xl" loading={status === 'loading' || authLoading} icon={<Sparkles className="h-5 w-5" />} iconPosition="left">
              {status === 'loading' ? 'Sending Magic Link...' : 'Send Magic Link'}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground/50">
            By signing in, you agree to our{' '}
            <a href="#" className="text-primary hover:underline font-medium">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-primary hover:underline font-medium">Privacy Policy</a>
          </p>

          <div className="pt-4 border-t border-border/50">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 text-sm text-muted-foreground/70 hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-pulse-glow" />
          </div>
          <p className="text-muted-foreground/70">Loading...</p>
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}