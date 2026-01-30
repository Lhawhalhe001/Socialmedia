const Tools = () => {
  const tools = [
    { name: "Meta Business Suite", category: "Management" },
    { name: "Hootsuite", category: "Scheduling" },
    { name: "Buffer", category: "Scheduling" },
    { name: "Canva", category: "Design" },
    { name: "CapCut", category: "Video" },
    { name: "Google Analytics", category: "Analytics" },
    { name: "Later", category: "Scheduling" },
    { name: "Notion", category: "Planning" },
  ];

  const skills = [
    "Content Strategy",
    "Copywriting",
    "Trend Analysis",
    "Hashtag Research",
    "Audience Growth",
    "A/B Testing",
    "Brand Voice Development",
    "Influencer Outreach",
    "Community Building",
    "Crisis Management",
    "Performance Reporting",
    "Competitor Analysis",
  ];

  return (
    <section id="tools" className="section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Tools */}
          <div>
            <p className="text-primary font-semibold mb-4 tracking-wide uppercase text-sm">My Toolkit</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">
              Tools I Use to <span className="gradient-text">Deliver Results</span>
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 group"
                >
                  <p className="font-semibold group-hover:gradient-text transition-all">{tool.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">{tool.category}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <p className="text-primary font-semibold mb-4 tracking-wide uppercase text-sm">Expertise</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">
              Skills That <span className="gradient-text">Set Me Apart</span>
            </h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-5 py-3 rounded-full bg-secondary border border-border text-foreground font-medium hover:border-primary hover:bg-primary/10 transition-all duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tools;
