import React from 'react';
import { skills, tools } from '../data/mock';
import { Sparkles } from 'lucide-react';

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
            Skills & Tools
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Skills */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Sparkles size={24} className="text-cyan-400" />
              Skills
            </h3>
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="group bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition-all duration-300 hover:translate-x-2"
                >
                  <p className="text-gray-300 font-medium group-hover:text-cyan-400 transition-colors">
                    {skill}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Sparkles size={24} className="text-coral-500" />
              Tools
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg text-center hover:from-cyan-500/10 hover:to-coral-500/10 transition-all duration-300 hover:scale-105 border border-gray-700 hover:border-cyan-500/50"
                >
                  <p className="text-gray-300 font-bold text-lg">{tool}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;