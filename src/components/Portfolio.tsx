import { TrendingUp, Users, Eye, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Portfolio = () => {
  const caseStudies = [
    {
      client: "LeemahCouture",
      industry: "Fashion designing",
      image: "bg-gradient-to-br from-pink-500/20 to-purple-500/20",
      metrics: [
        { icon: Users, label: "Followers", before: "1K", after: "3.7K", change: "+370%" },
        { icon: Heart, label: "Engagement", before: "1.2%", after: "8.5%", change: "+608%" },
        { icon: Eye, label: "Reach", before: "5K", after: "120K", change: "+2300%" },
      ],
      description: "Complete brand overhaul with consistent aesthetic, strategic hashtags, and influencer collaborations.",
    },
    {
      client: "Phatom HQ",
      industry: "Tech Startup",
      image: "bg-gradient-to-br from-blue-500/20 to-cyan-500/20",
      metrics: [
        { icon: Users, label: "Followers", before: "890", after: "12K", change: "+1248%" },
        { icon: Heart, label: "Engagement", before: "0.8%", after: "6.2%", change: "+675%" },
        { icon: Eye, label: "Leads/Month", before: "12", after: "85", change: "+608%" },
      ],
      description: "",
    },
    {
      client: "iGradeAcademy",
      industry: "Academics and E-Learning platform",
      image: "bg-gradient-to-br from-green-500/20 to-emerald-500/20",
      metrics: [
        { icon: Users, label: "Followers", before: "4.5K", after: "28K", change: "+522%" },
        { icon: Heart, label: "Engagement", before: "2.1%", after: "11.3%", change: "+438%" },
        { icon: TrendingUp, label: "Sales", before: "$2K", after: "$18K", change: "+800%" },
      ],
      description: "Multi-platform strategy with Reels, TikTok content, and community building for program launches.",
    },
  ];

  return (
    <section id="portfolio" className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary font-semibold mb-4 tracking-wide uppercase text-sm">Case Studies</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Real Results, <span className="gradient-text">Real Growth</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take my word for it. Here's the proof in the numbers — 
            real brands, real strategies, real transformations.
          </p>
        </div>

        {/* Case Studies */}
        <div className="space-y-8">
          {caseStudies.map((study, index) => (
            <div
              key={study.client}
              className="grid lg:grid-cols-2 gap-8 p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500"
            >
              {/* Visual */}
              <div className={`aspect-video rounded-xl ${study.image} flex items-center justify-center order-1 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="text-center">
                  <p className="text-3xl font-serif font-bold text-foreground">{study.client}</p>
                  <p className="text-muted-foreground mt-2">{study.industry}</p>
                </div>
              </div>

              {/* Content */}
              <div className={`order-2 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                    {study.industry}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-3">{study.client}</h3>
                <p className="text-muted-foreground mb-6">{study.description}</p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  {study.metrics.map((metric) => (
                    <div key={metric.label} className="p-4 rounded-xl bg-secondary/50">
                      <metric.icon size={20} className="text-primary mb-2" />
                      <p className="text-xs text-muted-foreground mb-1">{metric.label}</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm text-muted-foreground line-through">{metric.before}</span>
                        <span className="text-lg font-bold text-foreground">{metric.after}</span>
                      </div>
                      <p className="text-sm font-semibold text-primary mt-1">{metric.change}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="hero" size="xl" asChild>
            <a href="#contact">Get Results Like These</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
