'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Shield, TrendingUp, Zap, CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  headline: 'Transform Your Financial Future',
  subheadline:
    'Streamline payments, manage cash flow, and grow your business with our intelligent fintech platform designed for modern enterprises and individuals.',
  description:
    'Join thousands of businesses and consumers who trust FinFlow for secure, fast, and transparent financial solutions. Experience the future of finance today.',
  primaryCtaText: 'Get Started Free',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  trustIndicators: ['Bank-level security', '99.9% uptime', 'SOC 2 compliant'],
  features: [
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description: 'Bank-grade encryption and compliance',
    },
    {
      icon: 'TrendingUp',
      title: 'Smart Analytics',
      description: 'AI-powered financial insights',
    },
    {
      icon: 'Zap',
      title: 'Instant Processing',
      description: 'Real-time payment processing',
    },
  ],
  statsLabel: 'Trusted by 10,000+ businesses worldwide',
  backgroundGradient: true,
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    const icons = {
      Shield: Shield,
      TrendingUp: TrendingUp,
      Zap: Zap,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Shield;
    return <IconComponent className="h-6 w-6" />;
  };

  return (
    <section id="hero" className="bg-background text-foreground relative overflow-hidden">
      {config.backgroundGradient && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="py-20 lg:py-32">
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {config.trustIndicators.map((indicator, idx) => (
              <Badge
                key={idx}
                variant="secondary"
                className="bg-muted text-muted-foreground border-border"
              >
                <CheckCircle className="h-3 w-3 mr-1" />
                <span data-editable={`trustIndicators[${idx}]`}>{indicator}</span>
              </Badge>
            ))}
          </div>

          {/* Main Content */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <span
                data-editable="headline"
                className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
              >
                {config.headline}
              </span>
            </h1>

            <p
              className={`text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-8 leading-relaxed transition-all duration-1000 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <span data-editable="subheadline">{config.subheadline}</span>
            </p>

            <p
              className={`text-base sm:text-lg text-muted-foreground mb-12 max-w-2xl mx-auto transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <span data-editable="description">{config.description}</span>
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center mb-8 transition-all duration-1000 delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold group"
              >
                <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              <span data-editable="statsLabel">{config.statsLabel}</span>
            </p>
          </div>

          {/* Feature Cards */}
          <div
            className={`grid md:grid-cols-3 gap-6 max-w-5xl mx-auto transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {config.features.map((feature, idx) => (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 text-primary rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    {getIcon(feature.icon)}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
