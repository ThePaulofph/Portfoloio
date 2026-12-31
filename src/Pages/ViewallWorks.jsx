
import React from 'react'
import Navbar from '../Components/Navbar'
import ProjectCard from '../Components/ProjectCard'
import Footer from "../Sections/Footer"
import { DESIGNPROJECTS, PROJECTS } from '../utils/data'

const ViewallWorks = () => {
  return (
    <>
      <Navbar />

      <main className="container mx-auto px-4 py-12">

        {/* Page heading */}
        <header className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 mb-2">
            Portfolio
          </p>

          <h1 className="section-title mb-3">
            My Works
          </h1>

          <p className="text-secondary max-w-2xl">
            A collection of digital products, web applications and creative
            designs showcasing my work across development and visual design.
          </p>
        </header>

        {/* Development projects */}
        <section className="mb-20" aria-labelledby="development-heading">
          <div className="mb-7">
            <h2 id="development-heading" className="text-2xl font-bold mb-2">
              Development Projects
            </h2>

            <p className="text-secondary text-sm">
              Websites, applications and digital products I've designed and built.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={`development-${project.id}`}
                imgUrl={project.image}
                title={project.title}
                tags={project.tags}
                link={project.Link}
              />
            ))}
          </div>
        </section>

        {/* Graphic design projects */}
        <section className="mb-16" aria-labelledby="design-heading">
          <div className="mb-7">
            <h2 id="design-heading" className="text-2xl font-bold mb-2">
              Graphic Design & Creative Works
            </h2>

            <p className="text-secondary text-sm">
              Visual identities, graphics and other creative projects.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {DESIGNPROJECTS.map((project) => (
              <ProjectCard
                key={`design-${project.id}`}
                imgUrl={project.image}
                title={project.title}
                tags={project.tags}
                link={project.Link}
              />
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default ViewallWorks
