import { useRouter } from '@tanstack/react-router';
import { CheckCircle, Clock, Star, Shield, TrendingUp, Home, Building2, ArrowRight, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const benefits = [
  {
    icon: Clock,
    title: 'Results in 60 Seconds',
    description: 'Get a comprehensive Vastu analysis of your property instantly — no waiting, no appointments.',
  },
  {
    icon: CheckCircle,
    title: 'Scientifically Scored',
    description: 'Our algorithm evaluates 9 key Vastu parameters based on classical Vastu Shastra principles.',
  },
  {
    icon: TrendingUp,
    title: 'Investment Insights',
    description: 'Understand how Vastu compliance can impact your property value and long-term prosperity.',
  },
  {
    icon: Shield,
    title: 'Expert Guidance',
    description: 'Receive actionable correction tips for each problematic area identified in your property.',
  },
];

const stats = [
  { value: '10,000+', label: 'Properties Analysed' },
  { value: '9', label: 'Vastu Parameters' },
  { value: '4', label: 'Score Tiers' },
  { value: '100%', label: 'Free to Use' },
];

const propertyTypes = [
  { icon: Home, label: 'Residential', desc: 'Homes, Villas, Apartments' },
  { icon: Building2, label: 'Commercial', desc: 'Offices, Shops, Warehouses' },
];

export default function LandingPage() {
  const router = useRouter();

  const handleStartAnalysis = () => {
    router.navigate({ to: '/vastu-form' });
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/assets/generated/hero-bg.dim_1440x700.png')" }}
          aria-hidden="true"
        />
        {/* Overlay */}
        <div className="absolute inset-0 hero-overlay" aria-hidden="true" />

        {/* Decorative mandala ring */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/10 opacity-30 animate-spin-slow pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-accent/15 opacity-20 pointer-events-none"
          aria-hidden="true"
        />

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-sm font-medium mb-6 backdrop-blur-sm">
            <Compass className="w-4 h-4 text-accent" />
            <span>Ancient Wisdom · Modern Analysis</span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 max-w-4xl mx-auto">
            Check Your Property's Vastu{' '}
            <span className="text-accent">in 60 Seconds</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8 leading-relaxed">
            Discover if your home or office aligns with Vastu Shastra principles. Get a detailed score,
            identify problem areas, and receive expert correction tips — completely free.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleStartAnalysis}
              size="lg"
              className="gold-gradient text-primary-foreground font-semibold px-8 py-4 text-lg rounded-xl shadow-glow hover:opacity-90 transition-all hover:scale-105 border-0"
            >
              <Compass className="w-5 h-5 mr-2" />
              Start Vastu Analysis
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <p className="text-primary-foreground/60 text-sm">
              No registration required · Free forever
            </p>
          </div>

          {/* Stats Row */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-card/10 backdrop-blur-sm border border-primary-foreground/10 rounded-xl p-4"
              >
                <p className="font-serif text-2xl font-bold text-accent">{stat.value}</p>
                <p className="text-primary-foreground/70 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-background mandala-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Why VastuCheck Pro</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Make Informed Property Decisions
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Whether you're buying, building, or investing — Vastu compliance can significantly impact
              your well-being and financial prosperity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="border-border card-glow hover:shadow-glow transition-shadow duration-300 group">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <benefit.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-serif font-semibold text-lg text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Property Types Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-3">
              Works for All Property Types
            </h2>
            <p className="text-muted-foreground">
              Our Vastu analysis covers both residential and commercial properties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {propertyTypes.map((type) => (
              <button
                key={type.label}
                onClick={handleStartAnalysis}
                className="group flex items-center gap-5 p-6 bg-card rounded-2xl border border-border card-glow hover:border-primary/40 hover:shadow-glow transition-all duration-300 text-left"
              >
                <div className="w-14 h-14 rounded-xl gold-gradient flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <type.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-foreground">{type.label}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{type.desc}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-primary ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Simple Process</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: '01', title: 'Enter Property Details', desc: 'Fill in 9 key Vastu parameters about your property — directions, room placements, and more.' },
              { step: '02', title: 'Get Your Vastu Score', desc: 'Our algorithm instantly calculates your Vastu compliance score out of 100 based on classical principles.' },
              { step: '03', title: 'Receive Expert Tips', desc: 'Get detailed correction suggestions for each problematic area to improve your property\'s Vastu.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center mx-auto mb-4 shadow-glow">
                  <span className="font-serif font-bold text-xl text-primary-foreground">{item.step}</span>
                </div>
                <h3 className="font-serif font-bold text-xl text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={handleStartAnalysis}
              size="lg"
              className="gold-gradient text-primary-foreground font-semibold px-8 py-4 text-lg rounded-xl hover:opacity-90 transition-all hover:scale-105 border-0"
            >
              <Star className="w-5 h-5 mr-2" />
              Check My Property Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
