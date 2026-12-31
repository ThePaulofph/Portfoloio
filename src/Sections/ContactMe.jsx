
import React from "react";

import {
  IoMdMail,
  IoMdPhonePortrait,
} from "react-icons/io";

import {
  FaGitAlt,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

import {
  FaGlobe,
} from "react-icons/fa6";

import {
  ABOUT_ME,
  collabApps,
} from "../utils/data";

import ContactInfoCard from "../Components/ContactInfoCard";
import logo1 from "../assets/images/logo.jpg";

const ContactMe = () => {
  const angle = 360 / collabApps.length;

  return (
    <section id="contact" className="block">

      <div className="container mx-auto px-8 py-16">

        {/* INTRODUCTION */}
        <div className="w-full lg:w-[60vw] mx-auto">

          <h2 className="section-title">
            Let's Connect
          </h2>

          <p className="text-sm md:text-base text-center mt-5 leading-7">
            Have a project in mind, an opportunity to discuss,
            or an idea worth bringing to life? I'd love to hear
            from you. Whether you're looking for a developer,
            creative designer, technology professional or a
            potential collaborator, let's connect and explore
            what we can create together.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-16 mt-16">

          {/* CONTACT INFORMATION */}
          <div className="space-y-5">

            <h3 className="text-xl font-bold mb-6">
              Get in Touch
            </h3>

            <a href={`mailto:${ABOUT_ME.email}`}>
              <ContactInfoCard
                icon={<IoMdMail />}
                text={ABOUT_ME.email}
              />
            </a>

            <a href="tel:+2348109817134">
              <ContactInfoCard
                icon={<IoMdPhonePortrait />}
                text={ABOUT_ME.phone}
              />
            </a>

            <a
              href={ABOUT_ME.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ContactInfoCard
                icon={<FaGitAlt />}
                text={ABOUT_ME.github}
              />
            </a>

            <a
              href={ABOUT_ME.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ContactInfoCard
                icon={<FaInstagram />}
                text="Instagram"
              />
            </a>

            <a
              href={ABOUT_ME.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ContactInfoCard
                icon={<FaLinkedin />}
                text="LinkedIn"
              />
            </a>

            <a
              href={ABOUT_ME.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ContactInfoCard
                icon={<FaGlobe />}
                text="Paulofph.com"
              />
            </a>

          </div>

          {/* TECHNOLOGY CIRCLE */}
          <div className="lg:ml-auto xl:w-[38rem] mt-16 md:mt-0">

            <div className="relative left-1/2 flex w-[22rem] aspect-square border border-primary -translate-x-1/2 scale-75 md:scale-100 rounded-full">

              <div className="flex w-60 aspect-square m-auto border border-primary rounded-full">

                <div className="w-[6rem] aspect-square m-auto p-[0.2rem] bg-conic-gradient rounded-full">

                  <div className="flex items-center justify-center w-full h-full bg-n-8 rounded-full">

                    <img
                      src={logo1}
                      width={68}
                      height={68}
                      alt="Paulofph personal brand logo"
                    />

                  </div>

                </div>

              </div>

              <ul>
                {collabApps.map((app, index) => (
                  <li
                    key={app.id}
                    className="absolute top-0 left-1/2 h-1/2 -ml-[1.6rem] origin-bottom"
                    style={{
                      transform: `rotate(${index * angle}deg)`,
                    }}
                  >

                    <div
                      className="relative -top-[1.6rem] flex w-[3.2rem] h-[3.2rem] bg-n-7 border border-n-1/15 rounded-xl"
                      style={{
                        transform: `rotate(-${index * angle}deg)`,
                      }}
                    >

                      <img
                        className="m-auto"
                        width={app.width}
                        height={app.height}
                        src={app.icon}
                        alt={app.title}
                        loading="lazy"
                      />

                    </div>

                  </li>
                ))}
              </ul>

            </div>

          </div>

        </div>

        {/* FINAL CTA */}
        <div className="text-center mt-20">

          <h3 className="text-2xl md:text-3xl font-bold">
            Have something in mind?
          </h3>

          <p className="text-sm mt-3">
            Let's turn your ideas into something meaningful.
          </p>

          <a
            href={`mailto:${ABOUT_ME.email}?subject=${encodeURIComponent(
              "Let's Work Together - Paulofph"
            )}`}
            className="inline-block mt-6"
          >
            <button className="action-btn btn-scale-anim">
              Start a Conversation
            </button>
          </a>

        </div>

      </div>

    </section>
  );
};

export default ContactMe;
