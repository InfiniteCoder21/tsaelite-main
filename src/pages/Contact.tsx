import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Mail, MapPin, Phone, Instagram, 
  MessageCircle, Send, Clock
} from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success('Message sent!', {
      description: 'We\'ll get back to you as soon as possible.',
    });
    
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'fhstsa@friscoisd.org',
      href: 'mailto:fhstsa@friscoisd.org',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '(469) 633-5800',
      href: 'tel:+14696335800',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Frisco High School, 6401 Parkwood Blvd, Frisco, TX 75034',
      href: 'https://maps.google.com/?q=Frisco+High+School+6401+Parkwood+Blvd+Frisco+TX',
    },
    {
      icon: Clock,
      title: 'Meeting Times',
      value: 'Wednesdays, 3:30 PM - 4:30 PM',
      href: null,
    },
  ];

  const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/tsa_eliteclub', handle: '@tsa_eliteclub' },
    { icon: MessageCircle, label: 'GroupMe', href: '#', handle: 'Join Chat' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative hero-gradient overflow-hidden pt-20">
        <div className="absolute inset-0 pattern-grid opacity-20" />

        <div className="relative container-custom py-24 lg:py-28">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl mb-8 border border-primary-foreground/20 animate-fade-in-down">
              <Mail className="w-10 h-10 text-primary-foreground" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
              Contact Us
            </h1>

            <p className="text-lg lg:text-xl text-primary-foreground/80 leading-relaxed max-w-3xl mx-auto animate-fade-in-up delay-200">
              Have questions about FHS TSA? We'd love to hear from you. Send us a message 
              and we'll respond as soon as possible.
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

      {/* Contact Form & Info */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <Card variant="elevated" className="p-8 lg:p-10 border border-border/50">
              <h2 className="text-2xl font-bold text-foreground mb-2 font-display">
                Send a Message
              </h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and we'll get back to you shortly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                      First Name
                    </label>
                    <Input
                      id="firstName"
                      name="firstName"
                      required
                      placeholder="John"
                      className="h-12"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                      Last Name
                    </label>
                    <Input
                      id="lastName"
                      name="lastName"
                      required
                      placeholder="Doe"
                      className="h-12"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="h-12"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    required
                    placeholder="How can we help?"
                    className="h-12"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Tell us more about your question or inquiry..."
                    rows={5}
                    className="resize-none"
                  />
                </div>

                <Button 
                  type="submit" 
                  variant="hero" 
                  size="lg" 
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="w-5 h-5" />
                </Button>
              </form>
            </Card>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2 font-display">
                Contact Information
              </h2>
              <p className="text-muted-foreground mb-8">
                You can also reach us through any of these channels.
              </p>

              <div className="space-y-4 mb-10">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  const content = (
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
                        <Icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{info.title}</div>
                        <div className="text-muted-foreground">{info.value}</div>
                      </div>
                    </div>
                  );

                  return info.href ? (
                    <a
                      key={index}
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block hover:shadow-md transition-shadow rounded-xl"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={index}>{content}</div>
                  );
                })}
              </div>

              {/* Social Links */}
              <h3 className="text-xl font-bold text-foreground mb-4 font-display">
                Follow Us
              </h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                    >
                      <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-card border border-border hover:bg-primary hover:border-primary hover:shadow-md transition-all">
                        <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary-foreground transition-colors" />
                        <span className="text-sm font-medium text-foreground group-hover:text-primary-foreground transition-colors">
                          {social.handle}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Map */}
              <div className="mt-10">
                <Card variant="default" className="overflow-hidden border border-border">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3343.1785678765!2d-96.8127!3d33.1607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c3c5a0c0000:0x0!2sFrisco%20High%20School!5e0!3m2!1sen!2sus!4v1234567890"
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Frisco High School Location"
                  />
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
