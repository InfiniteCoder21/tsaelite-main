import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

const searchablePages = [
  { title: 'About Us', path: '/about', keywords: ['about', 'mission', 'vision', 'history'] },
  { title: 'Team', path: '/team', keywords: ['team', 'officers', 'members', 'leadership'] },
  { title: 'Events', path: '/events', keywords: ['events', 'meetings', 'workshops', 'competitions'] },
  { title: 'Competitions', path: '/competitions', keywords: ['competitions', 'events', 'tsa', 'challenges'] },
  { title: 'Resources', path: '/resources', keywords: ['resources', 'materials', 'guides', 'help'] },
  { title: 'Get Involved', path: '/get-involved', keywords: ['join', 'membership', 'sign up', 'involved'] },
  { title: 'Contact', path: '/contact', keywords: ['contact', 'email', 'phone', 'reach out'] },
];

export function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<typeof searchablePages>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim()) {
      const filtered = searchablePages.filter(page =>
        page.title.toLowerCase().includes(query.toLowerCase()) ||
        page.keywords.some(keyword => keyword.toLowerCase().includes(query.toLowerCase()))
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setQuery('');
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      inputRef.current?.focus();
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        setQuery('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleResultClick = (path: string) => {
    navigate(path);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <div ref={searchRef} className="relative">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(true)}
        className="w-9 h-9"
        aria-label="Search"
      >
        <Search className="h-4 w-4" />
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <Card className="relative w-full max-w-2xl shadow-2xl border border-border">
            <div className="flex items-center gap-2 p-4 border-b border-border">
              <Search className="h-5 w-5 text-muted-foreground" />
              <Input
                ref={inputRef}
                type="text"
                placeholder="Search pages... (Press Ctrl+K or Cmd+K)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="border-0 focus-visible:ring-0 text-base"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            {results.length > 0 && (
              <div className="max-h-96 overflow-y-auto p-2">
                {results.map((result, index) => (
                  <button
                    key={index}
                    onClick={() => handleResultClick(result.path)}
                    className={cn(
                      "w-full text-left px-4 py-3 rounded-lg hover:bg-accent transition-colors",
                      "flex items-center gap-3"
                    )}
                  >
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium text-foreground">{result.title}</div>
                      <div className="text-sm text-muted-foreground">{result.path}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
            {query && results.length === 0 && (
              <div className="p-8 text-center text-muted-foreground">
                No results found for &quot;{query}&quot;
              </div>
            )}
            {!query && (
              <div className="p-8 text-center text-muted-foreground">
                Start typing to search pages...
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}

