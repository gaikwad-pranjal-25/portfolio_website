import React from 'react';
import { education } from '../data/mock';

const Education = () => (
  <section id="education" className="py-20 bg-black">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
        Education
      </h2>
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item) => (
          <article
            key={item.id}
            className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-cyan-500/60 transition-colors"
          >
            <h3 className="text-lg font-semibold text-white">{item.degree}</h3>
            <p className="text-cyan-400 mt-2">{item.institution}</p>
            <div className="flex items-center justify-between gap-4 mt-4 text-sm text-gray-400">
              <span>{item.year}</span>
              {item.result && <span className="text-white font-medium">{item.result}</span>}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
