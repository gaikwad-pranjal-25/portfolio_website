import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../data/mock';

const Projects = () => (
  <section id="projects" className="py-20 bg-black">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
        Technical Projects
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-cyan-500/60 transition-colors"
          >
            <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
            <p className="text-gray-400 leading-relaxed flex-1">{project.description}</p>
            <div className="flex flex-wrap gap-2 mt-5">
              {project.technologies.map((technology) => (
                <span key={technology} className="text-xs px-2.5 py-1 rounded-full bg-gray-800 text-cyan-200">
                  {technology}
                </span>
              ))}
            </div>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium mt-6"
            >
              {project.linkLabel}
              {project.linkLabel === 'View on GitHub'
                ? <Github size={17} aria-hidden="true" />
                : <ArrowUpRight size={17} aria-hidden="true" />}
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
