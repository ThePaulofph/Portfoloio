
import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-orange-100 text-secondary px-6 py-10">
      <div className="container mx-auto max-w-6xl">

        <div className="flex flex-col md:flex-row justify-between gap-8">

          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="/"
              className="text-2xl font-bold tracking-tight"
              aria-label="Paulofph homepage"
            >
              Paulofph<span className="text-primary">.</span>
            </a>

            <p className="text-sm leading-6 mt-3">
              Chibueze Ndubuisi Adibe — Brand Designer, Full-Stack
              Developer, IT Professional and Founder of PassCityAi.
            </p>

            <p className="text-xs mt-3 opacity-75">
              I design. I build. I create. I lead.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-sm mb-4">
              Explore
            </h3>

            <div className="flex flex-col gap-3 text-sm">
              <a href="/#hero" className="hover:text-primary transition-colors">
                Home
              </a>
              <a href="/#skills" className="hover:text-primary transition-colors">
                Skills
              </a>
              <a href="/#projects" className="hover:text-primary transition-colors">
                Projects
              </a>
              <a href="/#about" className="hover:text-primary transition-colors">
                About Me
              </a>
              <a href="/#contact" className="hover:text-primary transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold text-sm mb-4">
              Let's Connect
            </h3>

            <div className="flex gap-4 text-xl">
              <a
                href="https://github.com/ThePaulofph"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/chibueze-adibe-280126282"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://www.instagram.com/paul.adibe.754"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="mailto:pauladibe24@gmail.com"
                aria-label="Email"
                title="Email"
              >
                <FaEnvelope />
              </a>
            </div>

            <a
              href="https://passcityai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm mt-5 hover:text-primary transition-colors"
            >
              Discover PassCityAi ↗
            </a>
          </div>

        </div>

        <div className="border-t border-secondary/20 mt-10 pt-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <p>
            © {currentYear} Paulofph. All rights reserved.
          </p>

          <p>
            Designed & Built by Chibueze Ndubuisi Adibe.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
