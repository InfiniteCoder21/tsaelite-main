import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background pt-20">
      <div className="text-center px-4">
        <div className="relative mb-8">
          <div className="text-[200px] font-display font-bold gradient-text leading-none">
            404
          </div>
          <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-primary/20 to-secondary/20 -z-10" />
        </div>
        
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display">
          Page Not Found
        </h1>
        
        <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. 
          Let's get you back on track.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/">
            <Button variant="hero" size="lg">
              <Home className="w-5 h-5" />
              Back to Home
            </Button>
          </Link>
          <Button variant="outline" size="lg" onClick={() => window.history.back()}>
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
