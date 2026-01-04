import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Mail, MessageCircle, Instagram, ArrowRight, 
  CheckCircle2, Users, Trophy, Lightbulb, Heart
} from 'lucide-react';

export default function GetInvolved() {
  const joinSteps = [
    { number: '01', title: 'Attend a Meeting', description: 'Come to one of our chapter meetings to learn more about TSA and meet current members.' },
    { number: '02', title: 'Sign Up', description: 'Complete the membership form and pay dues to become an official TSA member.' },
    { number: '03', title: 'Choose Your Events', description: 'Explore competitive events that match your interests and start preparing with your team.' },
    { number: '04', title: 'Get Involved', description: 'Participate in meetings, workshops, competitions, and social events throughout the year.' },
  ];

  const benefits = [
    { icon: Trophy, title: 'Compete & Win', description: 'Participate in 40+ competitive events at regional, state, and national levels.' },
    { icon: Users, title: 'Build Community', description: 'Connect with like-minded students who share your passion for technology.' },
    { icon: Lightbulb, title: 'Develop Skills', description: 'Learn practical skills in coding, engineering, design, and leadership.' },
    { icon: Heart, title: 'Make Impact', description: 'Create technology solutions that make a difference in your community.' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative hero-gradient overflow-hidden pt-20">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative container-custom py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl mb-8 border border-primary-foreground/20 animate-fade-in-down">
              <Users className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up">Get Involved</h1>
            <p className="text-lg lg:text-xl text-primary-foreground/80 leading-relaxed max-w-3xl mx-auto animate-fade-in-up delay-200">
              Ready to join the FHS TSA community? Here's everything you need to know about becoming a member.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" className="fill-background" />
          </svg>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">Benefits</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">Why Join FHS TSA?</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} variant="feature" className="p-6 text-center animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl mb-4 shadow-md mx-auto">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2 font-display">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="section-padding bg-muted/30 pattern-dots">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">Getting Started</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">How to Join</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {joinSteps.map((step, index) => (
              <Card key={index} variant="elevated" className="p-6 relative z-10 border border-border/50 h-full animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="text-5xl font-bold font-display gradient-text mb-4">{step.number}</div>
                <h3 className="text-xl font-bold text-foreground mb-2 font-display">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">Connect With Us</span>
              <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">Get in Touch</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">Have questions about FHS TSA? Reach out through any of these channels.</p>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email Us', value: 'fhstsa@friscoisd.org', href: 'mailto:fhstsa@friscoisd.org' },
                  { icon: Instagram, label: 'Follow on Instagram', value: '@tsa_eliteclub', href: 'https://instagram.com/tsa_eliteclub' },
                  { icon: MessageCircle, label: 'Join GroupMe', value: 'FHS TSA Chat', href: '#' },
                ].map((contact, index) => {
                  const Icon = contact.icon;
                  return (
                    <a key={index} href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all group">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground group-hover:text-primary transition-colors">{contact.label}</div>
                        <div className="text-sm text-muted-foreground">{contact.value}</div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary ml-auto transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>
            <Card variant="elevated" className="p-8 border border-border/50">
              <h3 className="text-2xl font-bold text-foreground mb-6 font-display">Quick Sign-Up</h3>
              <p className="text-muted-foreground mb-6">Fill out our interest form and we'll reach out with next steps.</p>
              <div className="space-y-4 mb-6">
                {['No prior experience required', 'Open to all FHS students', 'Flexible time commitment', 'Mentorship available'].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <Button variant="hero" size="lg" className="w-full">
                Complete Interest Form
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary" />
        <div className="absolute inset-0 pattern-grid opacity-10" />
        <div className="relative container-custom text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">Ready to Start Your TSA Journey?</h2>
          <p className="text-lg lg:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of students developing skills, competing, and building lifelong friendships through FHS TSA.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/events"><Button variant="hero-white" size="lg">See Upcoming Events</Button></Link>
            <Link to="/about"><Button variant="hero-outline" size="lg">Learn More About Us</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
}