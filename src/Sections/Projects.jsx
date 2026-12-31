
import React from "react";
import DevelopmentCarousel from "../Components/DevelopmentCarousel";
import DesignCarousel from "../Components/DesignCarousel";
import ProjectDetails from "./PasscityCaseStudy";
import { Link } from "react-router-dom";
import { PROJECTS } from "../utils/data";

const Projects = () => {
  const featuredProject = PROJECTS.find(
    (project) => project.id === 1
  );

  return (
    <section
      id="projects"
      className="bg-background mt-14 py-10 block scroll-mt-20"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="lg:w-[65vw] mx-auto text-center mb-12">
          <h2 className="section-title">
            Selected Projects & Creative Work
          </h2>

          <p className="text-sm leading-7 mt-4 text-gray-500">
            A collection of digital products, web applications and visual
            designs I've worked on. Each project represents my approach to
            solving problems through technology, creativity and thoughtful
            execution.
          </p>
        </div>
      </div>

      <DevelopmentCarousel />

      <DesignCarousel />

      <div className="flex justify-center items-center mt-8">
        <Link
          to="/viewall"
          className="mb-5 flex items-center justify-center action-btn-outline btn-scale-anim"
          aria-label="View all projects and design work"
        >
          View All Projects
        </Link>
      </div>

      {/* Featured Project Case Study */}
      {/* {featuredProject && (
        <ProjectDetails project={featuredProject} />
      )} */}
    </section>
  );
};

export default Projects;
