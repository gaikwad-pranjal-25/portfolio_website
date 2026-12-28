import React from 'react';
import { Award } from 'lucide-react';
import { achievements } from '../data/mock';

const KeyAchievements = () => (
  <section id="achievements" className="py-20 bg-gray-900">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
        Key Achievements
      </h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item) => (
          <article
            key={item.id}
            className="bg-black/50 border border-gray-800 rounded-xl p-6 hover:border-cyan-500/60 transition-colors"
          >
            <Award size={24} className="text-cyan-400 mb-4" aria-hidden="true" />
            <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
            <p className="text-gray-400 leading-relaxed">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default KeyAchievements;
