
import React from "react";

const ProjectDetails = ({ project }) => {
  if (!project) return null;

  return (
    <section className="py-16">
      <div className="container mx-auto px-5 md:px-8">

        {/* Project introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          <div className="overflow-hidden rounded-3xl">
            <img
              src={project.image}
              alt={`${project.title} project preview`}
              className="w-full object-cover"
              loading="lazy"
            />
          </div>

          <div>
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">
              Project Overview
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              {project.title}
            </h2>

            <p className="text-primary font-medium mt-2">
              {project.subtitle}
            </p>

            <p className="text-sm text-gray-500 leading-7 mt-5">
              {project.overview}
            </p>

            <a
              href={project.Link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex text-center items-center mt-7 action-btn btn-scale-anim"
            >
              Visit Project ↗
            </a>
          </div>
        </div>

        {/* Challenge and solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">

          <div className="rounded-2xl border border-white/10 p-6 md:p-8">
            <span className="text-primary text-sm font-semibold">
              THE CHALLENGE
            </span>

            <p className="text-sm text-gray-500 leading-7 mt-4">
              {project.challenge}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 p-6 md:p-8">
            <span className="text-primary text-sm font-semibold">
              THE SOLUTION
            </span>

            <p className="text-sm text-gray-500 leading-7 mt-4">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Features */}
        {project.features?.length > 0 && (
          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-7">
              Project Features
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {project.features.map((feature, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 p-6"
                >
                  <span className="text-primary text-sm font-semibold">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h4 className="font-semibold text-lg mt-4">
                    {feature.title}
                  </h4>

                  <p className="text-sm text-gray-500 leading-7 mt-3">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* My contribution */}
        {project.role?.length > 0 && (
          <div className="mt-16 rounded-3xl border border-white/10 p-6 md:p-10">
            <h3 className="text-2xl font-bold">
              My Contribution
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
              {project.role.map((item) => (
                <div
                  key={item}
                  className="border-l-2 border-primary pl-4 py-2"
                >
                  <p className="text-sm font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Technologies */}
        {project.technologies?.length > 0 && (
          <div className="mt-16">
            <h3 className="text-xl font-bold">
              Technologies & Tools
            </h3>

            <div className="flex flex-wrap gap-3 mt-6">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="px-4 py-2 rounded-full border border-white/10 text-sm"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default ProjectDetails;
