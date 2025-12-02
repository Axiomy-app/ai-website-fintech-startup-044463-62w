'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Zap, BarChart3, CreditCard, Globe, Lock } from 'lucide-react';

const DEFAULT_FEATURES = {
  title: 'Powerful Features for Modern Finance',
  subtitle: 'Everything you need to manage, process, and optimize your financial operations',
  features: [
    {
      icon: 'Shield',
      title: 'Bank-Grade Security',
      description:
        'Advanced encryption and multi-layer security protocols protect your financial data with enterprise-grade protection.',
      badge: 'Secure',
    },
    {
      icon: 'Zap',
      title: 'Instant Processing',
      description:
        'Lightning-fast transaction processing with real-time updates and automated reconciliation across all channels.',
      badge: 'Fast',
    },
    {
      icon: 'BarChart3',
      title: 'Smart Analytics',
      description:
        'AI-powered insights and predictive analytics help you make data-driven financial decisions with confidence.',
      badge: 'Intelligent',
    },
    {
      icon: 'CreditCard',
      title: 'Payment Solutions',
      description:
        'Comprehensive payment processing with support for multiple currencies, payment methods, and instant settlements.',
      badge: 'Flexible',
    },
    {
      icon: 'Globe',
      title: 'Global Compliance',
      description:
        'Built-in compliance tools ensure adherence to international financial regulations and reporting standards.',
      badge: 'Compliant',
    },
    {
      icon: 'Lock',
      title: 'Risk Management',
      description:
        'Advanced risk assessment algorithms and fraud detection systems protect against financial threats.',
      badge: 'Protected',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  Shield,
  Zap,
  BarChart3,
  CreditCard,
  Globe,
  Lock,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  const getIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName as keyof typeof iconMap];
    return IconComponent ? <IconComponent className="h-8 w-8" /> : null;
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="mt-6 pt-6 border-t border-border opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center text-primary text-sm font-medium">
                    Learn more
                    <svg
                      className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-muted text-muted-foreground rounded-lg p-8 max-w-2xl mx-auto">
            <p className="text-lg mb-4">Ready to transform your financial operations?</p>
            <p className="text-sm opacity-75">
              Join thousands of businesses already using our platform to streamline their finance
              workflows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
