import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Users, Mail, ArrowRight, Crown, Building2, 
  MessageSquare, Code2, Wrench, Palette, Rocket, Award
} from 'lucide-react';

export default function Team() {
  const officers = [
    {
      name: 'Tejas Gundapaneni',
      role: 'Officer',
      description: 'Helps with TSA.',
      gradient: 'from-primary to-rose-500',
    },
    {
      name: 'Siddharth Kakarla',
      role: 'Officer',
      description: 'Helps with TSA.',
      gradient: 'from-secondary to-indigo-500',
    },
    {
      name: 'Ishaan Nulu',
      role: 'Officer',
      description: 'Helps with TSA.',
      gradient: 'from-tsa-blue to-cyan-500',
    },
    {
      name: 'Krish Sughand',
      role: 'Officer',
      description: 'Helps with TSA.',
      gradient: 'from-tsa-gold to-amber-500',
    },
  ];

  const teamLeadAreas = [
    {
      title: 'Architecture & Construction Technology',
      description: 'CAD design, architectural modeling, structural engineering challenges',
      icon: Building2,
      events: ['Architectural Design', 'Structural Design & Engineering', 'CAD Engineering'],
    },
    {
      title: 'Communications Technology',
      description: 'Digital video, audio production, graphic design, and photography',
      icon: MessageSquare,
      events: ['Digital Video Production', 'Audio Podcasting', 'Promotional Design'],
    },
    {
      title: 'Computer Science & Information Technology',
      description: 'Software development, cybersecurity, game design, and web development',
      icon: Code2,
      events: ['Software Development', 'Cybersecurity', 'Video Game Design', 'Webmaster'],
    },
    {
      title: 'Leadership',
      description: 'Chapter management, public speaking, community service initiatives',
      icon: Crown,
      events: ['Chapter Team', 'Prepared Presentation', 'Extemporaneous Speech'],
    },
    {
      title: 'Manufacturing & Transportation',
      description: 'Manufacturing prototypes, flight challenges, transportation modeling',
      icon: Wrench,
      events: ['Manufacturing Prototype', 'Flight Endurance', 'Dragster Design'],
    },
    {
      title: 'STEM & the Arts',
      description: 'Animation, fashion design, technology problem solving',
      icon: Palette,
      events: ['STEM Animation', 'Fashion Design & Technology', 'Coding'],
    },
    {
      title: 'STEM, Technology & Research',
      description: 'Biotechnology, data science, system control, and research projects',
      icon: Rocket,
      events: ['Biotechnology Design', 'Data Science & Analytics', 'System Control Technology'],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative hero-gradient overflow-hidden pt-20">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/10 rounded-full blur-3xl" />

        <div className="relative container-custom py-24 lg:py-28">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl mb-8 border border-primary-foreground/20 animate-fade-in-down">
              <Users className="w-10 h-10 text-primary-foreground" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
              Our Leadership Team
            </h1>

            <p className="text-lg lg:text-xl text-primary-foreground/80 leading-relaxed max-w-3xl mx-auto animate-fade-in-up delay-200">
              Meet the dedicated officers and team leads who make Frisco High School TSA 
              a thriving community of innovators and leaders.
            </p>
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

      {/* Officers Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              Chapter Officers
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
              2024-2025 Officers
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our elected officers lead the chapter and ensure every member has the opportunity to succeed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {officers.map((officer, index) => (
              <Card
                key={index}
                variant="elevated"
                className="p-6 text-center border border-border/50 hover:shadow-xl transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-br ${officer.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                  <span className="text-2xl font-bold text-primary-foreground">
                    {officer.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1 font-display">
                  {officer.name}
                </h3>
                <div className="text-primary font-semibold mb-3">{officer.role}</div>
                <p className="text-muted-foreground text-sm">{officer.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Lead Areas Section */}
      <section className="section-padding bg-muted/30 pattern-dots">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              Competition Areas
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
              Team Lead Areas
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Join a team that matches your interests. Each area is led by experienced members 
              who guide projects and competition preparation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {teamLeadAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Card
                  key={index}
                  variant="feature"
                  className="p-6 group animate-fade-in-up"
                  style={{ animationDelay: `${index * 75}ms` }}
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl mb-4 shadow-md group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2 font-display">
                    {area.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{area.description}</p>
                  <div className="border-t border-border pt-4">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Sample Events
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {area.events.map((event, idx) => (
                        <span key={idx} className="text-xs bg-muted px-2 py-1 rounded-md text-foreground">
                          {event}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advisor Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              Faculty Advisor
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Chapter Advisor
            </h2>
            <Card variant="elevated" className="p-8 border border-border/50">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-tsa-gold to-amber-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Award className="w-10 h-10 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2 font-display">
                Frisco High School TSA Advisor
              </h3>
              <p className="text-muted-foreground mb-4">
                Our chapter advisor provides guidance, mentorship, and support for all TSA activities 
                and competitions. Contact the chapter for advisor information.
              </p>
              <a href="mailto:fhstsa@friscoisd.org">
                <Button variant="outline" size="default">
                  <Mail className="w-4 h-4" />
                  Contact Advisor
                </Button>
              </a>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/95 to-tsa-navy-dark" />
        <div className="absolute inset-0 pattern-grid opacity-10" />

        <div className="relative container-custom text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Join a Team?
          </h2>

          <p className="text-lg lg:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Find your passion and contribute to our chapter's success. Every member 
            plays a vital role in making FHS TSA great.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/get-involved">
              <Button variant="hero-white" size="lg">
                Get Started
                <ArrowRight className="w-5 h-5" />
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
