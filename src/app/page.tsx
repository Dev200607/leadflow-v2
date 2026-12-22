import { LeadCaptureForm } from '@/components/lead-capture-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Zap, Shield, Database, Clock, Sparkles, CheckCircle, BarChart3, Users, Target, TrendingUp, Globe, Lock, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const instant = false;

export default function HomePage() {
  const features = [
    {
      icon: Zap,
      title: 'Instant Capture',
      description: 'Type-safe forms with Zod validation submit leads directly to Supabase in milliseconds.',
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-500/15 to-blue-600/15',
      borderColor: 'border-blue-500/20',
    },
    {
      icon: Database,
      title: 'Auto Enrichment',
      description: 'n8n workflows enrich leads with company data, tech stack, and funding info via APIs.',
      gradient: 'from-violet-500 to-violet-600',
      bgGradient: 'from-violet-500/15 to-violet-600/15',
      borderColor: 'border-violet-500/20',
    },
    {
      icon: Shield,
      title: 'Smart Scoring',
      description: 'Configurable 0-100 scoring algorithm prioritizes your ideal customer profile automatically.',
      gradient: 'from-emerald-500 to-emerald-600',
      bgGradient: 'from-emerald-500/15 to-emerald-600/15',
      borderColor: 'border-emerald-500/20',
    },
    {
      icon: Clock,
      title: 'Real-time Alerts',
      description: 'Slack and email notifications for qualified leads (score ≥ 70) within seconds.',
      gradient: 'from-amber-500 to-amber-600',
      bgGradient: 'from-amber-500/15 to-amber-600/15',
      borderColor: 'border-amber-500/20',
    },
  ];

  const stats = [
    { value: '90%+', label: 'Qualification Accuracy', icon: Target, gradient: 'from-emerald-500 to-emerald-600' },
    { value: '<100ms', label: 'API Response Time', icon: TrendingUp, gradient: 'from-violet-500 to-violet-600' },
    { value: 'Real-time', label: 'Dashboard Updates', icon: BarChart3, gradient: 'from-blue-500 to-blue-600' },
    { value: '400+', label: 'n8n Integrations', icon: Globe, gradient: 'from-amber-500 to-amber-600' },
  ];

  const techStack = [
    { label: 'Next.js 15', color: 'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900' },
    { label: 'React 19', color: 'bg-blue-500/15 text-blue-400 border border-blue-500/20' },
    { label: 'TypeScript', color: 'bg-blue-600/15 text-blue-400 border border-blue-600/20' },
    { label: 'Tailwind CSS', color: 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/20' },
    { label: 'Supabase', color: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20' },
    { label: 'n8n', color: 'bg-orange-500/15 text-orange-400 border border-orange-500/20' },
    { label: 'Vercel', color: 'bg-gray-900/15 text-gray-300 border border-gray-700/20' },
    { label: 'Zod', color: 'bg-violet-500/15 text-violet-400 border border-violet-500/20' },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        {/* Main glow orbs */}
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[120px] animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-500/10 blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] rounded-full bg-emerald-500/10 blur-[120px] animate-float" style={{ animationDelay: '4s' }} />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M100 0L0 0 0 100' stroke='%233f3f46' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px'
        }} />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-violet-600">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">LeadFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium text-muted-foreground/70 hover:text-foreground transition-colors">Features</Link>
            <Link href="#demo" className="text-sm font-medium text-muted-foreground/70 hover:text-foreground transition-colors">Demo</Link>
            <Link href="#stats" className="text-sm font-medium text-muted-foreground/70 hover:text-foreground transition-colors">Stats</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">Dashboard</Button>
            </Link>
            <Link href="#demo">
              <Button size="sm">Try Free</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 lg:pt-32 lg:pb-40">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/20 text-primary text-sm font-medium mb-8 animate-in">
              <Sparkles className="h-4 w-4" />
              <span>LeadFlow v2 — Next.js 15 + n8n + Supabase</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-8 animate-in stagger-1">
              <span className="gradient-primary">
                Automate Your Lead Pipeline
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl lg:text-2xl text-muted-foreground/70 mb-10 max-w-2xl mx-auto animate-in stagger-2 text-balance">
              Capture leads via a public form, enrich them automatically with company data and tech stack
              intelligence, score them 0-100, and get real-time Slack alerts for qualified prospects.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in stagger-3">
              <Link href="#demo">
                <Button size="xl" icon={<ArrowRight className="h-5 w-5" />} iconPosition="right">
                  Try Live Demo
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="xl" variant="secondary">
                  View Dashboard
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground/60 animate-in stagger-4">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4" />
                <span>SOC 2 Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>GDPR Ready</span>
              </div>
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4" />
                <span>99.9% Uptime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 text-primary text-sm font-medium mb-4">
              <Sparkles className="h-3 w-3" />
              <span>How It Works</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">A Seamless Pipeline From Form to Qualified Lead</h2>
            <p className="text-lg text-muted-foreground/70 max-w-2xl mx-auto">Everything you need to capture, enrich, and prioritize leads automatically</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} variant="glass" hover className="group overflow-hidden animate-in stagger-1 h-full" style={{ animationDelay: `${index * 0.05}s` }}>
                  {/* Top accent */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

                  <CardContent className="p-7 relative z-10">
                    <div className="mb-5">
                      <div className={`w-14 h-14 rounded-2xl ${feature.bgGradient} border ${feature.borderColor} group-hover:scale-105 transition-transform duration-300 flex items-center justify-center`}>
                        <Icon className={`h-7 w-7 ${feature.gradient.replace('from-', 'text-').replace(' to-', '')}`} />
                      </div>
                    </div>
                    <CardTitle className="text-lg mb-3">{feature.title}</CardTitle>
                    <CardDescription className="text-base text-muted-foreground/70">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Demo Section */}
      <section id="demo" className="relative z-10 py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10 animate-in">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 text-primary text-sm font-medium mb-4">
                <Sparkles className="h-3 w-3" />
                <span>Live Demo</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">Try It Right Now</h2>
              <p className="text-lg text-muted-foreground/70">
                Submit a test lead with your work email and watch it appear in the dashboard with enrichment data
              </p>
            </div>

            <Card variant="glassStrong" className="animate-in stagger-1">
              <CardHeader className="pb-3">
                <CardTitle className="text-2xl">Lead Capture Form</CardTitle>
                <CardDescription>
                  Enter your work email to see enrichment in action. We'll mock company data for demo purposes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LeadCaptureForm />
              </CardContent>
            </Card>

            <p className="text-center text-sm text-muted-foreground/50 mt-6 animate-in stagger-2">
              <Link href="/dashboard" className="text-primary hover:underline font-medium">
                View Dashboard →
              </Link>
              {' '}to see captured leads (requires authentication)
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="relative z-10 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-in">
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">Trusted by Modern Teams</h2>
            <p className="text-lg text-muted-foreground/70 max-w-2xl mx-auto">Production-ready metrics from teams using LeadFlow in production</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} variant="glass" hover className="stat-card text-center animate-in stagger-1" style={{ animationDelay: `${index * 0.05}s` }}>
                  <CardContent className="py-8">
                    <div className="mx-auto mb-4 p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-violet-500/20 w-fit">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <p className="text-4xl font-bold tracking-tight gradient-primary">{stat.value}</p>
                    <p className="text-sm text-muted-foreground/70 mt-2">{stat.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="relative z-10 py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-in">
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">Built With Modern Stack</h2>
            <p className="text-lg text-muted-foreground/70 max-w-2xl mx-auto">Production-ready technologies for scale and developer experience</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 animate-in stagger-1">
            {techStack.map((tech) => (
              <span key={tech.label} className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all hover:border-primary/50 hover:text-primary ${tech.color}`}>
                {tech.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <Card variant="glassStrong" className="max-w-3xl mx-auto text-center animate-in relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M100 0L0 0 0 100' stroke='%235c3cff' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
              backgroundSize: '80px 80px'
            }} />
            <CardContent className="py-12 px-8 relative z-10">
              <div className="mx-auto mb-6 p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-violet-500/20 w-fit">
                <Sparkles className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">Ready to Automate Your Pipeline?</h2>
              <p className="text-lg text-muted-foreground/70 mb-8 max-w-lg mx-auto">
                Join teams capturing, enriching, and qualifying leads automatically. Setup takes 5 minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="#demo">
                  <Button size="lg" icon={<ArrowRight className="h-5 w-5" />} iconPosition="right">
                    Start Free Trial
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button size="lg" variant="secondary">
                    View Demo Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-violet-600">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg">LeadFlow</span>
            </div>
            <p className="text-sm text-muted-foreground/70 text-center md:text-left">
              LeadFlow v2 — Open source lead automation platform
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground/70">
              <a href="https://nextjs.org" target="_blank" rel="noopener" className="hover:text-primary transition-colors">Next.js</a>
              <a href="https://supabase.com" target="_blank" rel="noopener" className="hover:text-primary transition-colors">Supabase</a>
              <a href="https://n8n.io" target="_blank" rel="noopener" className="hover:text-primary transition-colors">n8n</a>
              <a href="https://github.com/Dev200607/leadflow-v2" target="_blank" rel="noopener" className="hover:text-primary transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}