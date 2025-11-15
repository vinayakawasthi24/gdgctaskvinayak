import { Facebook, Twitter, Instagram, Linkedin, Github, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-google rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">GD</span>
              </div>
              <span className="font-bold text-xl">GDGC</span>
            </div>
            <p className="text-background/80 text-sm leading-relaxed">
              Google Developer Group Club - Empowering students to learn, build, and innovate with cutting-edge technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#events" className="text-background/80 hover:text-background transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="#highlights" className="text-background/80 hover:text-background transition-colors">
                  Highlights
                </a>
              </li>
              <li>
                <a href="#why-join" className="text-background/80 hover:text-background transition-colors">
                  Why Join
                </a>
              </li>
              <li>
                <a href="#register" className="text-background/80 hover:text-background transition-colors">
                  Register
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:gdgc@university.edu"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  gdgc@university.edu
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span className="text-background/80">
                  Tech Campus, Innovation Hub<br />Room 404, Building A
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex space-x-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/80 hover:text-background transition-colors hover:scale-110 transform"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/80 hover:text-background transition-colors hover:scale-110 transform"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/80 hover:text-background transition-colors hover:scale-110 transform"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/80 hover:text-background transition-colors hover:scale-110 transform"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/80 hover:text-background transition-colors hover:scale-110 transform"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
            <p className="text-background/60 text-sm">
              © 2025 GDGC. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
