import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Trophy, Users, Lightbulb, Code2, Rocket, ArrowRight, 
  CheckCircle2, Target, Award, Zap, Cpu, ChevronRight, Calendar
} from 'lucide-react';
import { NewsletterSignup } from '@/components/NewsletterSignup';

export default function Home() {
  const stats = [
    { label: 'Active Members', value: '50+', icon: Users },
    { label: 'Competitions', value: '15+', icon: Trophy },
    { label: 'Projects Built', value: '30+', icon: Lightbulb },
    { label: 'Awards Won', value: '20+', icon: Award },
  ];

  const whatWeDo = [
    {
      icon: Trophy,
      title: 'Competitive Events',
      description: 'Compete in 40+ STEM challenges including robotics, coding, CAD, and engineering design at Texas TSA.',
      gradient: 'from-primary to-primary/70',
    },
    {
      icon: Users,
      title: 'Leadership Development',
      description: 'Build real-world leadership skills through chapter officer roles and team collaboration.',
      gradient: 'from-secondary to-secondary/70',
    },
    {
      icon: Rocket,
      title: 'Innovation Projects',
      description: 'Create cutting-edge technology solutions that make a difference in the Frisco community.',
      gradient: 'from-tsa-blue to-tsa-blue/70',
    },
    {
      icon: Code2,
      title: 'STEM Learning',
      description: 'Access workshops, tutorials, and mentorship to advance your technology skills.',
      gradient: 'from-tsa-gold to-tsa-gold/70',
    },
  ];

  const benefits = [
    'Compete at local, state, and national levels',
    'Build a portfolio of technology projects',
    'Network with industry professionals',
    'Earn scholarships and recognition',
    'Develop leadership and teamwork skills',
    'Access to exclusive resources and tools',
  ];

  const upcomingHighlights = [
    { event: 'Weekly Workshops', date: 'Every Wednesday', location: 'FHS Room TBD' },
    { event: 'Texas TSA State Conference', date: 'Spring 2025', location: 'Frisco, TX' },
    { event: 'National TSA Conference', date: 'Summer 2025', location: 'TBD' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative hero-gradient overflow-hidden pt-20 lg:pt-32">
        {/* Background Elements */}
        <div className="absolute inset-0 pattern-grid opacity-30" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative container-custom py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-8 animate-fade-in-down">
                <div className="h-2 w-2 bg-primary rounded-full animate-pulse" />
                <span className="text-sm font-medium text-primary-foreground/90">
                  Frisco High School TSA Chapter
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-[1.1] mb-6 animate-fade-in-up">
                Where Tomorrow's
                <span className="block mt-2 relative">
                  <span className="relative z-10 bg-gradient-to-r from-primary-foreground via-primary to-tsa-gold bg-clip-text text-transparent">
                    Innovators Unite
                  </span>
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg lg:text-xl text-primary-foreground/80 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 animate-fade-in-up delay-200">
                Join Frisco High School's Technology Student Association and enhance your personal 
                development, leadership, and career opportunities in STEM.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-in-up delay-300">
                <Link to="/get-involved">
                  <Button variant="hero-white" size="lg">
                    Join FHS TSA
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="hero-outline" size="lg">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative animate-fade-in-up delay-400">
              <div className="relative aspect-square max-w-lg mx-auto">
                {/* Floating shapes */}
                <div className="absolute -top-8 -left-8 w-24 h-24 bg-primary/30 rounded-2xl rotate-12 animate-float blur-sm" />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-tsa-gold/20 rounded-full animate-float delay-300" />
                <div className="absolute top-1/2 -right-12 w-16 h-16 bg-tsa-blue/30 rounded-xl -rotate-12 animate-float delay-500" />
                
                {/* Main card */}
                <div className="relative bg-card/10 backdrop-blur-xl rounded-3xl p-2 border border-primary-foreground/10 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop"
                    alt="Students collaborating on tech project"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  
                  {/* Floating badge */}
                  <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-lg border border-border/50 animate-fade-in-up delay-600">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                        <Zap className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <div className="font-display font-bold text-foreground">50+</div>
                        <div className="text-sm text-muted-foreground">Active Members</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              className="fill-background"
            />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-background relative -mt-1">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 rounded-2xl bg-card border border-border/50 hover-lift animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-2xl mb-4 shadow-md">
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div className="text-3xl lg:text-4xl font-bold font-display gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="section-padding bg-muted/30 pattern-dots">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              Our Programs
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
              What We Do
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              FHS TSA provides opportunities for students to explore STEM careers, develop leadership skills, 
              and compete in technology challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {whatWeDo.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card
                  key={index}
                  variant="feature"
                  className="p-8 group animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3 font-display">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                Upcoming
              </span>
              <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
                Key Dates & Events
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Stay ahead with our upcoming workshops, competitions, and chapter activities. 
                Don't miss your chance to compete and grow.
              </p>

              <div className="space-y-4 mb-8">
                {upcomingHighlights.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{item.event}</div>
                      <div className="text-sm text-muted-foreground">{item.date} • {item.location}</div>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/events">
                <Button variant="navy" size="lg">
                  View All Events
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>

            <div className="relative order-first lg:order-last">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop"
                  alt="TSA Competition"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 text-primary-foreground">
                    <Trophy className="w-8 h-8" />
                    <span className="font-display font-bold text-xl">Texas TSA Competition</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Movement Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop"
                  alt="Team collaboration"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 text-primary-foreground">
                    <Cpu className="w-8 h-8" />
                    <span className="font-display font-bold text-xl">Build the Future</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                Why Join Us
              </span>
              <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
                Lead the Tech Movement
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Join FHS TSA and gain access to competitive events, leadership opportunities, 
                and a network of passionate innovators building the future.
              </p>

              <div className="space-y-4 mb-10">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 animate-fade-in-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="mt-1 flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

              <Link to="/get-involved">
                <Button variant="navy" size="lg">
                  Get Involved Today
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding bg-background">
        <div className="container-custom max-w-4xl">
          <NewsletterSignup />
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary" />
        <div className="absolute inset-0 pattern-grid opacity-10" />
        
        <div className="relative container-custom text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl mb-8 border border-primary-foreground/20">
            <Target className="w-10 h-10 text-primary-foreground" />
          </div>
          
          <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6 max-w-3xl mx-auto">
            Ready to Shape the Future?
          </h2>
          
          <p className="text-lg lg:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Whether you're passionate about robotics, coding, engineering, or leadership, 
            FHS TSA has a place for you. Join us and start making an impact today.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/get-involved">
              <Button variant="hero-white" size="lg">
                Join Our Chapter
                <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="hero-outline" size="lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}