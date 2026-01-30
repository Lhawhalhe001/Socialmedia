import { Instagram, Twitter, Facebook, Linkedin } from "lucide-react";

const About = () => {
  const platforms = [
    { icon: Instagram, label: "Instagram", color: "hover:text-pink-500" },
    { icon: Twitter, label: "X (Twitter)", color: "hover:text-foreground" },
    { icon: Facebook, label: "Facebook", color: "hover:text-blue-500" },
    { icon: Linkedin, label: "LinkedIn", color: "hover:text-blue-400" },
  ];

  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image/Visual Side */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden gradient-border glow-effect">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 via-secondary to-primary/10 flex items-center justify-center">
                <div className="text-center p-8">
                  <p className="text-8xl font-serif font-bold gradient-text">L</p>
                  <p className="text-muted-foreground mt-4">Creative Strategist</p>
                </div>
              </div>
            </div>
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 p-4 rounded-xl card-elevated animate-float">
              <p className="text-2xl font-bold gradient-text">3+</p>
              <p className="text-xs text-muted-foreground">Years Experience</p>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <p className="text-primary font-semibold mb-4 tracking-wide uppercase text-sm">About Me</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Strategy Meets <span className="gradient-text">Creativity</span>
            </h2>
            
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Hey! I'm Lhawhalhe — a social media manager who believes in the power of 
                authentic connection and data-driven strategies. I don't just post content; 
                I craft stories that resonate, engage, and convert.
              </p>
              <p>
                With a blend of creative instinct and analytical thinking, I've helped 
                brands transform their social presence from overlooked to unforgettable. 
                Whether you're a startup finding your voice or an established brand ready 
                to scale, I bring consistency, strategy, and results.
              </p>
            </div>

            {/* Platforms */}
            <div className="mt-10">
              <p className="text-sm text-muted-foreground mb-4">Platforms I Master</p>
              <div className="flex gap-4">
                {platforms.map(({ icon: Icon, label, color }) => (
                  <div
                    key={label}
                    className={`p-4 rounded-xl bg-card border border-border transition-all duration-300 ${color} hover:border-primary/50 hover:-translate-y-1`}
                    title={label}
                  >
                    <Icon size={24} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
