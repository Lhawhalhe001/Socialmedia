import { Target, Palette, TrendingUp, Users, BarChart3, Megaphone, ArrowRight } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Target,
      title: "Social Media Strategy",
      description: "Custom strategies aligned with your brand goals, audience insights, and market trends for maximum impact.",
    },
    {
      icon: Palette,
      title: "Content Creation",
      description: "Scroll-stopping visuals, compelling captions, and strategic scheduling that keeps your brand consistent.",
    },
    {
      icon: TrendingUp,
      title: "Brand Growth",
      description: "Data-backed growth tactics to increase followers, reach, and engagement across all platforms.",
    },
    {
      icon: Users,
      title: "Community Management",
      description: "Building genuine connections with your audience through timely responses and meaningful engagement.",
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Detailed performance tracking with actionable insights to continuously optimize your strategy.",
    },
    {
      icon: Megaphone,
      title: "Paid Ads Support",
      description: "Strategic paid campaign setup and management to amplify your organic efforts and drive conversions.",
    },
  ];

  return (
    <section id="services" className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary font-semibold mb-4 tracking-wide uppercase text-sm">What I Do</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Services That <span className="gradient-text">Drive Results</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From strategy to execution, I provide comprehensive social media management 
            that transforms your online presence into a growth engine.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 card-elevated"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon size={28} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:gradient-text transition-all">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {service.description}
              </p>
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Learn More <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
