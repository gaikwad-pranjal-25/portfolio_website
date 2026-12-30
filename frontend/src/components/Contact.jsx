import React from 'react';
import { contactInfo } from '../data/mock';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
            Get In Touch
          </span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Email */}
          <a
            href={`mailto:${contactInfo.email}`}
            className="group bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition-all duration-300 hover:scale-105 border border-gray-800 hover:border-cyan-500/50"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                <Mail size={24} className="text-cyan-400" />
              </div>
              <div className="min-w-0">
                <p className="text-gray-400 text-sm mb-1">Email</p>
                <p className="break-all text-white font-medium group-hover:text-cyan-400 transition-colors">
                  {contactInfo.email}
                </p>
              </div>
            </div>
          </a>

          <a
            href={contactInfo.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition-all duration-300 hover:scale-105 border border-gray-800 hover:border-cyan-500/50"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                <Github size={24} className="text-cyan-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">GitHub</p>
                <p className="text-white font-medium group-hover:text-cyan-400 transition-colors">
                  {contactInfo.github.name}
                </p>
              </div>
            </div>
          </a>

          {/* Phone */}
          <a
            href={`tel:${contactInfo.phone}`}
            className="group bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition-all duration-300 hover:scale-105 border border-gray-800 hover:border-cyan-500/50"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                <Phone size={24} className="text-cyan-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Phone</p>
                <p className="text-white font-medium group-hover:text-cyan-400 transition-colors">
                  {contactInfo.phone}
                </p>
              </div>
            </div>
          </a>

          {/* Location */}
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center">
                <MapPin size={24} className="text-cyan-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Location</p>
                <p className="text-white font-medium">{contactInfo.location}</p>
              </div>
            </div>
          </div>

          {/* LinkedIn */}
          <a
            href={contactInfo.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition-all duration-300 hover:scale-105 border border-gray-800 hover:border-cyan-500/50"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                <Linkedin size={24} className="text-cyan-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">LinkedIn</p>
                <p className="text-white font-medium group-hover:text-cyan-400 transition-colors">
                  {contactInfo.linkedin.name}
                </p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;