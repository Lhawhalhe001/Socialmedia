import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Leemah",
      role: "Founder, Leemah couture.",
      content: "Lhawhalhe completely transformed our Instagram presence. We went from struggling to get 50 likes to consistently hitting 2K+ engagement. The strategy was spot-on, and the results speak for themselves.",
      rating: 5,
    },
    {
      name: "Tee jay",
      role: "CEO, Nexia",
      content: "Working with Lhawhalhe completely changed how our brand shows up online. Engagement increased, our content finally made sense, and communication was smooth throughout.",
      rating: 5,
    },
    {
      name: "Aurora",
      role: "Ui/Ux designer",
      content: "Lhawhalhe understands social media beyond just posting. The strategy, content ideas, and execution helped our brand grow and attract the right audience.",
      rating: 5,
    },
    {
      name: "Holywoman",
      role: "CEO, IgradeAcademy",
      content: "Our page finally looks and feels like a real brand. Engagement went up and we started getting better leads. Would 100% recommend Lhawhalhe.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary font-semibold mb-4 tracking-wide uppercase text-sm">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            What Clients <span className="gradient-text">Say About Me</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Real feedback from real clients who've experienced real growth.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 relative"
            >
              <Quote className="absolute top-6 right-6 text-primary/20" size={48} />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground leading-relaxed mb-6 relative z-10">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                  <span className="text-lg font-bold gradient-text">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
