import React from "react";
import Profile_Pic from "../assets/images/ProfilePic.png";

import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar";
import BlurText from "../Components/animations/Blurtext";

const Hero = () => {
  const handleAnimationComplete = () => {};

  return (
    <>
      <Navbar />

      <section id="hero" className="container mx-auto px-8">
        <div className="flex flex-col lg:flex-row gap-14 items-center justify-between mt-[30px]">
          {/* INTRODUCTION */}
          <div className="order-2 lg:order-1 text-center lg:text-left mt-5 lg:mt-0">
            <p className="text-sm md:text-base font-semibold tracking-widest uppercase text-primary">
              Brand Designer · Full-Stack Developer · IT Professional · Founder
              PasscityAi
            </p>

            <BlurText
              text="Hi, I'm Chibueze Ndubuisi Adibe."
              delay={100}
              animateBy="words"
              direction="top"
              onAnimationComplete={handleAnimationComplete}
              className="w-full text-2xl lg:text-3xl font-semibold text-black mt-5"
            />

            <h1 className="w-full lg:w-[550px] text-4xl lg:text-6xl font-bold leading-tight mt-3 bg-gradient-primary bg-clip-text text-primary">
              Known as Paulofph.
              <br />I Design. I Build. I Create. I Lead.
            </h1>

            <p className="w-full lg:w-[520px] text-sm md:text-base leading-relaxed mt-5 text-gray-700">
              I'm a Brand Designer, Full-Stack Developer, IT Professional and
              Founder of PassCityAi, passionate about combining creativity and
              technology to build meaningful digital experiences and solutions.
              From crafting visual identities and developing full-stack
              applications to building products that solve real-world problems,
              I turn ideas into functional, impactful experiences. As the
              founder of PassCityAi, I'm building an AI-powered learning, gaming
              and career community designed to bridge the gap between education
              and employment.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mt-5">
              {[
                "Brand Design",
                "Full-Stack Development",
                "IT Solutions",
                "Product Building",
                "Entrepreneurship",
              ].map((item) => (
                <span
                  key={item}
                  className="px-3 py-2 rounded-full text-xs md:text-sm border border-gray-300"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-7">
              <Link to="/viewall">
                <button className="action-btn-outline btn-scale-anim">
                  Explore My Work
                </button>
              </Link>

              <a href="#contact">
                <button className="action-btn btn-scale-anim">
                  Let's Work Together
                </button>
              </a>
            </div>

            <div className="mt-5">
              <a
                href="/docs/Chibueze_Ndubuisi_Adibe_Resume.pdf"
                download={"CV"}
                target="_blank"
              >
                <button className="flex-1 md:flex-none action-btn btn-scale-anim">
                  Download CV
                </button>
              </a>
            </div>
          </div>

          {/* PROFILE IMAGE */}
          <div className="h-[350px] md:h-[428px] bg-orange-100/50 rounded-3xl relative mx-auto order-1 lg:order-2">
            <img
              src={Profile_Pic}
              alt="Chibueze Ndubuisi Adibe, professionally known as Paulofph, Founder of PassCityAi"
              className="profile-pic"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
