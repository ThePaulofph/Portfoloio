
import React from "react";
import Profile_Pic from "../assets/images/P2.png";
import { ABOUT_ME } from "../utils/data";

const About = () => {
  return (
    <section
      id="about"
      className="container mx-auto px-8 py-16"
    >
      <h2 className="section-title text-left mb-10">
        About Me
      </h2>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center lg:items-start justify-between">

        {/* PROFILE IMAGE */}
        <div className="h-[350px] md:h-[428px] bg-orange-100/50 rounded-3xl mx-auto shrink-0">
          <img
            src={Profile_Pic}
            alt="Chibueze Ndubuisi Adibe, professionally known as Paulofph"
            className="profile-pic"
            loading="lazy"
          />
        </div>

        {/* ABOUT CONTENT */}
        <div className="flex-1">

          <p className="text-primary font-semibold text-sm tracking-widest uppercase">
            The Person Behind Paulofph
          </p>

          <h3 className="text-2xl md:text-3xl font-bold mt-3">
            Creativity meets technology.
          </h3>

          <div className="text-sm md:text-base leading-7 text-justify mt-5 space-y-5">
            {ABOUT_ME.content.split("\n\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* FOUNDER HIGHLIGHT */}
          <div className="mt-7 p-5 rounded-xl border border-primary/20">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Currently Building
            </p>

            <h4 className="text-xl font-bold mt-2">
              PassCityAi
            </h4>

            <p className="text-sm leading-6 mt-2">
              An AI-powered learning, gaming and career community
              connecting education with employment through
              intelligent study tools, interactive learning and
              career development solutions.
            </p>

            <a
              href="https://passcityai.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-sm font-semibold text-primary hover:underline"
            >
              Explore PassCityAi →
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="mt-8">
            <p className="text-sm font-semibold mb-4">
              Connect with me
            </p>

            <div className="flex flex-wrap gap-5">
              {ABOUT_ME.socialLinks.map((item) => (
                <a
                  href={item.Link}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.id}
                  aria-label={item.label}
                  title={item.label}
                  className="cursor-pointer group"
                >
                  <item.icon className="text-2xl text-secondary transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:-translate-y-1 group-hover:text-primary" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
