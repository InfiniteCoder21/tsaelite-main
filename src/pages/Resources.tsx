import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  BookOpen, ExternalLink, Search, Code2, Users, Trophy, 
  FileText, Link as LinkIcon, GraduationCap, Download, Folder
} from 'lucide-react';

// Sample resources - in a real app this would come from an API/database
const sampleResources = [
  {
    id: '1',
    title: 'Software Development Guide',
    description: 'Complete guide to preparing for the Software Development competition.',
    category: 'guide',
    url: '#',
  },
  {
    id: '2',
    title: 'CAD Tutorial Series',
    description: 'Learn Computer-Aided Design from scratch with our video tutorials.',
    category: 'tutorial',
    url: '#',
  },
  {
    id: '3',
    title: 'Officer Handbook',
    description: 'Resources and guidelines for chapter officers and leadership positions.',
    category: 'leadership',
    url: '#',
  },
  {
    id: '4',
    title: 'Competition Prep Checklist',
    description: 'Everything you need to prepare for TSA competitions.',
    category: 'competition',
    url: '#',
  },
];

export default function Resources() {
  const [searchQuery, setSearchQuery] = useState('');

  const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    tutorial: Code2,
    guide: BookOpen,
    leadership: Users,
    competition: Trophy,
    external_link: LinkIcon,
    handbook: FileText,
  };

  const categoryGradients: Record<string, string> = {
    tutorial: 'from-tsa-blue to-cyan-500',
    guide: 'from-emerald-500 to-teal-500',
    leadership: 'from-purple-500 to-pink-500',
    competition: 'from-primary to-rose-500',
    external_link: 'from-secondary to-indigo-500',
    handbook: 'from-tsa-gold to-amber-500',
  };

  const externalResources = [
    {
      title: 'TSA National Website',
      description: 'Official TSA resources, competition rules, and program information',
      url: 'https://tsaweb.org',
      icon: GraduationCap,
    },
    {
      title: 'TSA Competitive Events',
      description: 'Browse all competitive events with rules and guidelines',
      url: 'https://tsaweb.org/competitions-programs/tsa/high-school-competitions',
      icon: Trophy,
    },
    {
      title: 'Chapter Resources Hub',
      description: 'Access our shared resources, documents, and materials',
      url: '#',
      icon: Folder,
    },
    {
      title: 'Forms & Documents',
      description: 'Registration forms, guidelines, and chapter documents',
      url: '#',
      icon: FileText,
    },
  ];

  const filteredResources = sampleResources.filter(
    (resource) =>
      resource.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative hero-gradient overflow-hidden pt-20">
        <div className="absolute inset-0 pattern-grid opacity-20" />

        <div className="relative container-custom py-24 lg:py-28">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl mb-8 border border-primary-foreground/20 animate-fade-in-down">
              <BookOpen className="w-10 h-10 text-primary-foreground" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
              Resources & Learning
            </h1>

            <p className="text-lg lg:text-xl text-primary-foreground/80 leading-relaxed max-w-3xl mx-auto animate-fade-in-up delay-200">
              Access tutorials, guides, competition resources, and leadership materials 
              to help you succeed in TSA and beyond.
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

      {/* Search Section */}
      <section className="bg-card border-b border-border py-8">
        <div className="container-custom max-w-2xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-lg border-border focus:border-primary"
            />
          </div>
        </div>
      </section>

      {/* Essential Links */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="mb-10">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-2">
              Quick Access
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Essential Links
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {externalResources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <a
                  key={index}
                  href={resource.url}
                  target={resource.url.startsWith('http') ? '_blank' : undefined}
                  rel={resource.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Card variant="interactive" className="p-6 h-full">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                          <Icon className="w-7 h-7 text-primary-foreground" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors font-display">
                            {resource.title}
                          </h3>
                          <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                        </div>
                        <p className="text-muted-foreground">{resource.description}</p>
                      </div>
                    </div>
                  </Card>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chapter Resources */}
      <section className="section-padding bg-muted/30 pattern-dots">
        <div className="container-custom">
          <div className="mb-10">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-2">
              Learning Materials
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Chapter Resources
            </h2>
          </div>

          {filteredResources.length === 0 ? (
            <Card variant="elevated" className="p-12 text-center border border-border/50">
              <BookOpen className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {searchQuery ? 'No Resources Found' : 'No Resources Yet'}
              </h3>
              <p className="text-muted-foreground">
                {searchQuery ? 'Try a different search term' : 'Check back soon for new resources!'}
              </p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredResources.map((resource, index) => {
                const Icon = categoryIcons[resource.category] || BookOpen;
                const gradient = categoryGradients[resource.category] || 'from-muted to-muted-foreground';

                return (
                  <a
                    key={resource.id}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <Card variant="feature" className="p-6 h-full">
                      <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${gradient} rounded-xl mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                        <Icon className="w-7 h-7 text-primary-foreground" />
                      </div>

                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors font-display">
                          {resource.title}
                        </h3>
                        <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 ml-2" />
                      </div>

                      {resource.description && (
                        <p className="text-muted-foreground line-clamp-3">{resource.description}</p>
                      )}
                    </Card>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Additional Info */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <Card variant="gradient" className="p-10 text-center border border-primary/20 bg-gradient-to-br from-secondary/5 to-primary/5">
            <GraduationCap className="w-14 h-14 text-secondary mx-auto mb-6" />
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4 font-display">
              Need More Resources?
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              Can't find what you're looking for? Reach out to our officers or check the 
              official TSA website for additional materials and competition guides.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="https://tsaweb.org"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="navy" size="lg">
                  Visit TSA Website
                  <ExternalLink className="w-5 h-5" />
                </Button>
              </a>
              <Button variant="outline" size="lg">
                Contact Officers
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
