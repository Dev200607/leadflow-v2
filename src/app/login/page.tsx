'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mail, AlertCircle, CheckCircle, Loader2, Sparkles, Lock } from 'lucide-react';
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-background to-muted/50 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <Card variant="glassStrong" className="w-full max-w-md relative z-10 animate-in">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20">
            <Lock className="h-7 w-7 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
          <CardDescription className="text-muted-foreground/80">
            Enter your email to receive a magic link and access your dashboard
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {status === 'success' && (
            <div className="animate-in flex items-center gap-3 rounded-xl bg-green-500/10 p-4 border border-green-500/20">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/20">
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="font-medium text-green-700 dark:text-green-300">Magic link sent!</p>
                <p className="text-sm text-green-600 dark:text-green-400">{message}</p>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="animate-in flex items-center gap-3 rounded-xl bg-red-500/10 p-4 border border-red-500/20">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/20">
                <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
              </div>
              <p className="text-red-700 dark:text-red-300">{message}</p>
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

            <Button type="submit" className="w-full" size="xl" loading={status === 'loading' || authLoading} icon={<Sparkles className="h-4 w-4" />} iconPosition="left">
              {status === 'loading' ? 'Sending Magic Link...' : 'Send Magic Link'}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground/60">
            By signing in, you agree to our{' '}
            <a href="#" className="text-primary hover:underline font-medium">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-primary hover:underline font-medium">Privacy Policy</a>
          </p>

          <div className="pt-4 border-t border-border/50">
            <p className="text-center text-sm text-muted-foreground/60">
              <Link href="/" className="text-primary hover:underline font-medium">
                ← Back to Home
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin text-primary" /></div>}>
      <LoginForm />
    </Suspense>
  );
}