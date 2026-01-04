import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Target, Heart, Users, Lightbulb, Trophy, Rocket, Star, ArrowRight,
  GraduationCap, Award
} from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We encourage creative problem-solving and embrace new ideas that push technological boundaries.',
      gradient: 'from-tsa-gold to-amber-500',
    },
    {
      icon: Users,
      title: 'Teamwork',
      description: 'Collaboration is at our core. We believe the best solutions come from diverse perspectives working together.',
      gradient: 'from-tsa-blue to-cyan-500',
    },
    {
      icon: Trophy,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from competitions to community service projects.',
      gradient: 'from-primary to-rose-500',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We uphold the highest standards of ethics, honesty, and respect in all our activities.',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: Target,
      title: 'Leadership',
      description: 'We develop leaders who inspire others and make positive impacts in their schools and communities.',
      gradient: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Rocket,
      title: 'Growth',
      description: 'We foster continuous learning and personal development through hands-on STEM experiences.',
      gradient: 'from-secondary to-indigo-500',
    },
  ];

  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&auto=format&fit=crop',
      title: 'Texas State Competition',
      subtitle: 'Software Development Presentation',
    },
    {
      src: 'https://images.unsplash.com/photo-1581093458791-9d42e3c9b37f?w=600&auto=format&fit=crop',
      title: 'Robotics Challenge',
      subtitle: 'Team building competition robot',
    },
    {
      src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop',
      title: 'Workshop Session',
      subtitle: 'Collaborative project work',
    },
    {
      src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop',
      title: 'Chapter Meeting',
      subtitle: 'Weekly planning session',
    },
    {
      src: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop',
      title: 'Engineering Design',
      subtitle: 'CAD modeling project',
    },
    {
      src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&auto=format&fit=crop',
      title: 'Award Winners',
      subtitle: 'Celebrating achievements',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative hero-gradient overflow-hidden pt-20">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/10 rounded-full blur-3xl" />

        <div className="relative container-custom py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-primary-foreground/20 animate-fade-in-down">
              <Star className="h-4 w-4 text-tsa-gold" />
              <span className="text-sm font-medium text-primary-foreground/90">Our Mission & Values</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight animate-fade-in-up">
              About FHS TSA
            </h1>

            <p className="text-lg lg:text-xl text-primary-foreground/80 leading-relaxed max-w-3xl mx-auto animate-fade-in-up delay-200">
              We are Frisco High School's Technology Student Association — a community of passionate students 
              dedicated to exploring technology, developing leadership skills, and creating innovative solutions.
            </p>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              className="fill-muted/30"
            />
          </svg>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <Card variant="elevated" className="max-w-4xl mx-auto p-10 lg:p-14 text-center border border-border/50">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl mb-8 shadow-lg">
              <Target className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6 font-display">
              Our Mission
            </h2>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
              The Technology Student Association at Frisco High School enhances personal development, leadership, 
              and career opportunities in STEM for students who create, design, and compete. We empower 
              students to explore their interests in technology, engineering, and innovation while 
              building skills that will serve them throughout their academic and professional careers.
            </p>
          </Card>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              Photo Gallery
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              FHS TSA in Action
            </h2>
            <p className="text-lg text-muted-foreground">
              Our members competing, creating, and leading
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-2xl group h-72 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h3 className="font-display font-bold text-lg text-primary-foreground mb-1">
                    {image.title}
                  </h3>
                  <p className="text-sm text-primary-foreground/80">{image.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-muted/30 pattern-dots">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              What We Believe
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and shape the character of our chapter members.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  variant="feature"
                  className="p-8 group animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${value.gradient} rounded-2xl mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3 font-display">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                Our Journey
              </span>
              <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-8">
                Our Chapter Story
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  The Frisco High School TSA chapter was founded with a vision to create a supportive 
                  community where students passionate about technology could come together, learn, and 
                  grow. What started as a small group has evolved into a thriving organization.
                </p>
                <p>
                  Today, we participate in competitive events ranging from software development and 
                  robotics to engineering design and video game creation. Our members have earned 
                  recognition at regional, state, and national competitions.
                </p>
                <p>
                  Beyond competitions, we focus on real-world projects that benefit our school and 
                  the Frisco community. We believe technology should be used to solve problems and 
                  create positive change.
                </p>
                <p>
                  Whether you're a beginner curious about coding or an experienced engineer, our 
                  chapter welcomes all Frisco High School students ready to explore the exciting 
                  world of technology.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&auto=format&fit=crop"
                  alt="Students working together"
                  className="w-full h-auto"
                />
              </div>
              {/* Stats badge */}
              <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-5 shadow-lg border border-border/50">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-tsa-gold to-amber-500 rounded-xl flex items-center justify-center">
                    <Award className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl text-foreground">20+</div>
                    <div className="text-sm text-muted-foreground">Awards Won</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/95 to-tsa-navy-dark" />
        <div className="absolute inset-0 pattern-grid opacity-10" />

        <div className="relative container-custom text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl mb-8 border border-primary-foreground/20">
            <GraduationCap className="w-10 h-10 text-primary-foreground" />
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Be Part of Our Story
          </h2>

          <p className="text-lg lg:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join a community of innovators, creators, and leaders. Together, we're building 
            the future of technology at Frisco High School.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/get-involved">
              <Button variant="hero-white" size="lg">
                Join Our Chapter
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/team">
              <Button variant="hero-outline" size="lg">
                Meet Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}