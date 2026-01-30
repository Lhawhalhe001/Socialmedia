import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="container-custom section-padding relative z-10 pt-32">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-8 animate-fade-in">
            <Sparkles size={16} className="text-primary" />
            <span className="text-sm text-muted-foreground">Social Media Manager & Strategist</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6 animate-slide-up">
            Hi, I'm{" "}
            <span className="gradient-text">Lhawhalhe</span>
            <br />
            I Help Brands{" "}
            <span className="italic">Grow, Engage</span>
            <br />
            & Convert on Social Media
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Transforming social presence into measurable growth. 
            <span className="text-foreground font-medium"> +500% engagement, +10K followers, real conversions.</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Button variant="hero" size="xl" asChild>
              <a href="#portfolio">
                View My Work
                <ArrowRight size={20} />
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="#contact">Hire Lhawhalhe</a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-border/50 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div>
              <p className="text-3xl md:text-4xl font-bold gradient-text">10+</p>
              <p className="text-muted-foreground mt-1">Brands Grown</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold gradient-text">500k</p>
              <p className="text-muted-foreground mt-1">Total Reach</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold gradient-text">200%</p>
              <p className="text-muted-foreground mt-1">Avg. Growth</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
