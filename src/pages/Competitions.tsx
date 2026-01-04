import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Code2, Cpu, Gamepad2, Video, Palette, Wrench, Lightbulb, 
  Rocket, Award, ExternalLink, Trophy, Filter
} from 'lucide-react';

export default function Competitions() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Events', icon: Award },
    { id: 'coding', name: 'Coding & Software', icon: Code2 },
    { id: 'engineering', name: 'Engineering & Design', icon: Wrench },
    { id: 'media', name: 'Digital Media', icon: Video },
    { id: 'stem', name: 'STEM Challenges', icon: Rocket },
  ];

  const events = [
    {
      title: 'Software Development',
      category: 'coding',
      description: 'Design, develop, and test software applications that solve real-world problems.',
      skills: ['Programming', 'Problem Solving', 'Testing'],
      icon: Code2,
      gradient: 'from-tsa-blue to-cyan-500',
    },
    {
      title: 'Video Game Design',
      category: 'coding',
      description: 'Create engaging video games with compelling gameplay, graphics, and user experience.',
      skills: ['Game Development', 'Design', 'Storytelling'],
      icon: Gamepad2,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Cybersecurity',
      category: 'coding',
      description: 'Identify vulnerabilities and develop solutions to protect digital information.',
      skills: ['Security', 'Ethical Hacking', 'Protection'],
      icon: Cpu,
      gradient: 'from-primary to-rose-500',
    },
    {
      title: 'Engineering Design',
      category: 'engineering',
      description: 'Use the design process to create solutions for engineering problems.',
      skills: ['CAD', 'Prototyping', 'Testing'],
      icon: Wrench,
      gradient: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'Robotics',
      category: 'engineering',
      description: 'Design, build, and program robots to complete specific challenges.',
      skills: ['Mechanical Design', 'Programming', 'Problem Solving'],
      icon: Cpu,
      gradient: 'from-secondary to-indigo-500',
    },
    {
      title: 'Structural Engineering',
      category: 'engineering',
      description: 'Design and build structures that meet specific criteria for strength and efficiency.',
      skills: ['Physics', 'Engineering', 'Analysis'],
      icon: Rocket,
      gradient: 'from-slate-500 to-zinc-600',
    },
    {
      title: 'Digital Video Production',
      category: 'media',
      description: 'Create professional videos that tell compelling stories through digital media.',
      skills: ['Video Editing', 'Cinematography', 'Storytelling'],
      icon: Video,
      gradient: 'from-rose-500 to-primary',
    },
    {
      title: 'Graphic Design',
      category: 'media',
      description: 'Design visual communications that effectively convey messages to target audiences.',
      skills: ['Design Principles', 'Typography', 'Visual Communication'],
      icon: Palette,
      gradient: 'from-pink-500 to-purple-500',
    },
    {
      title: 'Biotechnology Design',
      category: 'stem',
      description: 'Research and develop solutions to biotechnology problems using scientific methods.',
      skills: ['Research', 'Lab Skills', 'Analysis'],
      icon: Lightbulb,
      gradient: 'from-teal-500 to-emerald-500',
    },
    {
      title: 'STEM Animation',
      category: 'stem',
      description: 'Create animations that explain STEM concepts in engaging and educational ways.',
      skills: ['Animation', 'Storytelling', 'STEM Knowledge'],
      icon: Rocket,
      gradient: 'from-tsa-gold to-amber-500',
    },
  ];

  const filteredEvents = selectedCategory === 'all' 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative hero-gradient overflow-hidden pt-20">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        
        <div className="relative container-custom py-24 lg:py-28">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl mb-8 border border-primary-foreground/20 animate-fade-in-down">
              <Award className="w-10 h-10 text-primary-foreground" />
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
              Competitive Events
            </h1>
            
            <p className="text-lg lg:text-xl text-primary-foreground/80 leading-relaxed max-w-3xl mx-auto animate-fade-in-up delay-200">
              TSA offers 40+ competitive events across technology, engineering, leadership, and design. 
              Challenge yourself, showcase your skills, and compete at local, state, and national levels.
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

      {/* Filter Section */}
      <section className="bg-card border-b border-border sticky top-16 lg:top-20 z-30">
        <div className="container-custom py-6">
          <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
            <Filter className="w-4 h-4" />
            <span>Filter by category</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              const isSelected = selectedCategory === category.id;
              return (
                <Button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  variant={isSelected ? 'hero' : 'outline'}
                  size="sm"
                  className={isSelected ? '' : 'border-border hover:border-primary/50'}
                >
                  <Icon className="w-4 h-4" />
                  {category.name}
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredEvents.map((event, index) => {
              const Icon = event.icon;
              return (
                <Card
                  key={index}
                  variant="feature"
                  className="p-8 group animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${event.gradient} rounded-2xl mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-3 font-display">
                    {event.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {event.description}
                  </p>
                  
                  <div className="space-y-3">
                    <div className="text-sm font-semibold text-foreground">Key Skills:</div>
                    <div className="flex flex-wrap gap-2">
                      {event.skills.map((skill, idx) => (
                        <Badge 
                          key={idx} 
                          variant="secondary"
                          className="bg-muted text-muted-foreground border border-border"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-muted/30 pattern-dots">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                Getting Started
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                How TSA Competitions Work
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  TSA competitions are structured to challenge students across multiple levels: 
                  chapter, regional, state, and national.
                </p>
                <p>
                  Each event has specific rules and guidelines. Teams or individuals work on 
                  projects throughout the year, preparing presentations, portfolios, and prototypes.
                </p>
                <p>
                  Competitions are judged by industry professionals and educators who provide 
                  valuable feedback and recognition for outstanding work.
                </p>
                <p>
                  Winning projects can earn scholarships, awards, and recognition at the 
                  National TSA Conference.
                </p>
              </div>
            </div>

            <Card variant="elevated" className="p-8 border border-border/50">
              <h3 className="text-2xl font-bold text-foreground mb-6 font-display">
                Competition Resources
              </h3>
              <div className="space-y-4">
                {[
                  {
                    title: 'Official Event Rules',
                    subtitle: 'TSA Competition Guidelines',
                    href: 'https://tsaweb.org/competitions-programs/tsa/high-school-competitions',
                  },
                  {
                    title: 'National TSA',
                    subtitle: 'Learn more about TSA',
                    href: 'https://tsaweb.org',
                  },
                  {
                    title: 'Past Winners',
                    subtitle: 'See award-winning projects',
                    href: 'https://tsaweb.org/competitions-programs',
                  },
                ].map((resource, idx) => (
                  <a
                    key={idx}
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-background border border-border rounded-xl hover:shadow-md hover:border-primary/50 transition-all group"
                  >
                    <div>
                      <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {resource.title}
                      </div>
                      <div className="text-sm text-muted-foreground">{resource.subtitle}</div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Explore All Events */}
      <section className="py-16 bg-background">
        <div className="container-custom">
          <Card variant="gradient" className="p-10 text-center border border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
            <ExternalLink className="w-14 h-14 text-primary mx-auto mb-6" />
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4 font-display">
              Explore All TSA Competitive Events
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              Visit the official TSA website to see the complete list of all 40+ competitive events 
              with detailed rules, judging criteria, and past winners.
            </p>
            <a
              href="https://tsaweb.org/competitions-programs/tsa/high-school-competitions"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="navy" size="lg">
                View All TSA Events
                <ExternalLink className="w-5 h-5" />
              </Button>
            </a>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary" />
        <div className="absolute inset-0 pattern-grid opacity-10" />

        <div className="relative container-custom text-center">
          <Trophy className="w-16 h-16 text-primary-foreground/90 mx-auto mb-8" />
          
          <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Compete?
          </h2>
          
          <p className="text-lg lg:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join our chapter and start preparing for your first TSA competition. 
            We'll support you every step of the way.
          </p>
          
          <Link to="/get-involved">
            <Button variant="hero-white" size="lg">
              Get Started
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
