import React from 'react';
import { Code2 } from 'lucide-react';
import { skillGroups } from '../data/mock';

const Skills = () => (
  <section id="skills" className="py-20 bg-gray-900">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
        Technical Skills
      </h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <article
            key={group.title}
            className="bg-black/50 border border-gray-800 rounded-xl p-6 hover:border-cyan-500/60 transition-colors"
          >
            <h3 className="flex items-center gap-2 text-lg font-semibold text-cyan-400 mb-4">
              <Code2 size={19} aria-hidden="true" />
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full bg-gray-800 text-sm text-gray-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
