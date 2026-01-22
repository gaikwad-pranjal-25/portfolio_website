import React from 'react';
import { contactInfo, aboutText } from '../data/mock';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-coral-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
              <img
                src={contactInfo.profileImage}
                alt="Pranjal Gaikwad"
                className="relative w-80 h-80 object-cover rounded-2xl shadow-2xl ring-4 ring-cyan-500/30 group-hover:ring-cyan-500/60 transition-all duration-300"
              />
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-line">
              {aboutText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;