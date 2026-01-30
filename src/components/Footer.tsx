import { Instagram, Twitter, Facebook, Linkedin, Heart } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/lha_wha_lhe3?igsh=MWJ2ZWFqcHVrMTZlYg%3D%3D&utm_source=qr", label: "Instagram" },
    { icon: Twitter, href: "https://x.com/lhawhalhe001?s=21", label: "Twitter" },
    { icon: Facebook, href: "https://www.facebook.com/lha.wha.lhe?mibextid=wwXIfr&mibextid=wwXIfr", label: "Facebook" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container-custom section-padding !py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <a href="#" className="text-3xl font-serif font-bold gradient-text">
              Lhawhalhe
            </a>
            <p className="text-muted-foreground mt-4 max-w-xs">
              Helping brands grow, engage, and convert through strategic social media management.
            </p>
            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <div className="space-y-3 text-muted-foreground">
              <p>
                <a href="mailto:hello@lhawhalhe.com" className="hover:text-primary transition-colors">
                  onabiyiabdulsamod@gmail.com
                </a>
              </p>
              <p>Available for freelance projects</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Lhawhalhe. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart size={14} className="text-primary fill-primary" /> for brands that want to grow
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
