import { LeadCaptureForm } from '@/components/lead-capture-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Zap, Shield, Database, Clock } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const instant = false;

export default function HomePage() {
  const features = [
    {
      icon: Zap,
      title: 'Instant Capture',
      description: 'Type-safe forms with Zod validation submit leads directly to Supabase in milliseconds.',
    },
    {
      icon: Database,
      title: 'Auto Enrichment',
      description: 'n8n workflows enrich leads with company data, tech stack, and funding info via APIs.',
    },
    {
      icon: Shield,
      title: 'Smart Scoring',
      description: 'Configurable 0-100 scoring algorithm prioritizes your ideal customer profile automatically.',
    },
    {
      icon: Clock,
      title: 'Real-time Alerts',
      description: 'Slack and email notifications for qualified leads (score ≥ 70) within seconds.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="h-4 w-4" />
              <span>LeadFlow v2 — Next.js 15 + n8n + Supabase</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6">
              Automate Your Lead Pipeline
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Capture leads via a public form, enrich them automatically with company data and tech stack
              intelligence, score them 0-100, and get real-time Slack alerts for qualified prospects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#demo">
                <Button size="lg">Try Live Demo <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline">View Dashboard</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A seamless pipeline from form submission to qualified lead in your dashboard
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="h-full border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription className="mt-2">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Demo Form */}
      <section id="demo" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Try It Live</h2>
              <p className="text-muted-foreground text-lg">
                Submit a test lead and watch it appear in the dashboard with enrichment data
              </p>
            </div>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">Lead Capture Form</CardTitle>
                <CardDescription>
                  Enter your work email to see enrichment in action. We'll mock company data for demo purposes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LeadCaptureForm />
              </CardContent>
            </Card>
            <p className="text-center text-sm text-muted-foreground mt-4">
              <a href="/dashboard" className="text-primary hover:underline">
                View Dashboard →
              </a>
              {' '}to see captured leads (requires authentication)
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Built With Modern Stack</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Production-ready technologies for scale and developer experience
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-muted-foreground/70 text-sm font-medium">
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-full">Next.js 15</span>
            <span className="px-4 py-2 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full">React 19</span>
            <span className="px-4 py-2 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-full">TypeScript</span>
            <span className="px-4 py-2 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full">Tailwind CSS</span>
            <span className="px-4 py-2 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 rounded-full">Supabase</span>
            <span className="px-4 py-2 bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 rounded-full">n8n</span>
            <span className="px-4 py-2 bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400 rounded-full">Vercel</span>
            <span className="px-4 py-2 bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 rounded-full">Zod</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>LeadFlow v2 — Open source lead automation platform</p>
          <p className="mt-2">
            Built with <a href="https://nextjs.org" className="text-primary hover:underline" target="_blank" rel="noopener">Next.js</a>,
            <a href="https://supabase.com" className="text-primary hover:underline" target="_blank" rel="noopener">Supabase</a>,
            and <a href="https://n8n.io" className="text-primary hover:underline" target="_blank" rel="noopener">n8n</a>
          </p>
        </div>
      </footer>
    </div>
  );
}