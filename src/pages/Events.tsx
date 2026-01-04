import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Calendar, MapPin, Clock, ExternalLink, Trophy, Users, 
  Laptop, Coffee, ChevronRight 
} from 'lucide-react';
import { format } from 'date-fns';

// Events data (updated per TSA Frisco schedule)
const sampleEvents = [
  // ---------------- PAST EVENTS ----------------
  {
    id: 'p1',
    title: 'Interest Meeting - Morning',
    description: 'Introduction to TSA, competition overview, and officer introductions.',
    date: '2025-11-19',
    location: 'Frisco High School – Coach Beeson Room',
    category: 'meeting',
    registration_link: null,
  },
  {
    id: 'p2',
    title: 'Interest Meeting - Afternoon',
    description: 'Team formation and overview of competitive events.',
    date: '2025-11-20',
    location: 'Frisco High School – Coach Beeson Room',
    category: 'meeting',
    registration_link: null,
  },
  {
    id: 'p3',
    title: 'First Chapter Meeting - Morning',
    description: 'Overview of Architecture, CS, STEM, and Leadership events.',
    date: '2025-12-04',
    location: 'Frisco High School – Classrooms',
    category: 'workshop',
    registration_link: null,
  },
  {
    id: 'p4',
    title: 'First Chapter Meeting - Afternoon',
    description: 'Hands-on preparation for software development and engineering events.',
    date: '2025-12-05',
    location: 'Frisco High School – Computer Labs',
    category: 'workshop',
    registration_link: null,
  },

  // ---------------- UPCOMING EVENTS ----------------
  {
    id: 'u1',
    title: 'Second Chapter Meeting',
    description: 'Weekly competitive preparation workshops begin.',
    date: '2025-12-18',
    location: 'Frisco High School – STEM Wing',
    category: 'workshop',
    registration_link: null,
  },

  // Weekly workshops (Tue–Thu, once per week)
  {
    id: 'u2',
    title: 'Workshop #1',
    description: 'Coding, app development, and problem-solving strategies.',
    date: '2026-01-06',
    location: 'Frisco High School – Computer Lab',
    category: 'workshop',
    registration_link: null,
  },
  {
    id: 'u3',
    title: 'Workshop #2',
    description: 'Design principles, modeling, and project planning.',
    date: '2026-01-14',
    location: 'Frisco High School – Engineering Room',
    category: 'workshop',
    registration_link: null,
  },
  {
    id: 'u4',
    title: 'Workshop #3',
    description: 'Creative design meets technical execution.',
    date: '2026-01-22',
    location: 'Frisco High School – Art Studio',
    category: 'workshop',
    registration_link: null,
  },

  // TSA Competitions
  {
    id: 'u5',
    title: 'TSA Regional Conference',
    description: 'Regional level competition to qualify for state.',
    date: '2026-02-07',
    location: 'North Texas Regional Venue',
    category: 'competition',
    registration_link: '#',
  },
  {
    id: 'u6',
    title: 'TSA State Conference',
    description: 'Texas TSA State Conference — advancement to nationals.',
    date: '2026-03-27',
    location: 'Texas State Convention Center',
    category: 'competition',
    registration_link: '#',
  },
  {
    id: 'u7',
    title: 'TSA National Conference',
    description: 'Compete against the best TSA chapters in the nation.',
    date: '2026-06-24',
    location: 'National Conference Venue',
    category: 'conference',
    registration_link: '#',
  },
];

export default function Events() {
  const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    competition: Trophy,
    meeting: Users,
    conference: Laptop,
    workshop: Laptop,
    social: Coffee,
  };

  const categoryColors: Record<string, string> = {
    competition: 'bg-primary/10 text-primary border-primary/20',
    meeting: 'bg-tsa-blue/10 text-tsa-blue border-tsa-blue/20',
    conference: 'bg-purple-500/10 text-purple-600 border-purple-200',
    workshop: 'bg-emerald-500/10 text-emerald-600 border-emerald-200',
    social: 'bg-tsa-gold/10 text-amber-600 border-tsa-gold/20',
  };

  const now = new Date();
  const upcomingEvents = sampleEvents.filter(event => new Date(event.date) >= now);
  const pastEvents = sampleEvents.filter(event => new Date(event.date) < now);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative hero-gradient overflow-hidden pt-20">
        <div className="relative container-custom py-24 lg:py-28 text-center">
          <Calendar className="w-16 h-16 text-primary-foreground mx-auto mb-6" />
          <h1 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-4">
            Events & Activities
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto">
            Meetings, workshops, and competitions for TSA members at Frisco High School.
          </p>
        </div>
      </section>

      {/* Upcoming */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-10">Upcoming Events</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => {
              const Icon = categoryIcons[event.category] || Calendar;
              return (
                <Card key={event.id} className="p-6">
                  <Badge className={`${categoryColors[event.category]} mb-3`}>
                    <Icon className="w-3 h-3 mr-1" />
                    {event.category}
                  </Badge>
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  <p className="text-muted-foreground mb-3">{event.description}</p>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {format(new Date(event.date), 'MMMM d, yyyy')}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {event.location}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Past */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-10">Past Events</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pastEvents.map(event => (
              <Card key={event.id} className="p-6 opacity-75">
                <h3 className="text-lg font-semibold">{event.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {format(new Date(event.date), 'MMMM d, yyyy')} — {event.location}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center bg-gradient-to-br from-secondary to-tsa-navy-dark text-white">
        <h2 className="text-4xl font-bold mb-4">Stay Involved</h2>
        <p className="text-lg mb-8">
          Follow @tsa_eliteclub on Instagram and stay connected with Frisco High School TSA.
        </p>
        <Link to="/get-involved">
          <Button variant="hero-white">
            Get Involved
            <ChevronRight className="w-5 h-5 ml-1" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
