import React from 'react';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-6xl md:text-8xl font-bold tracking-wider mb-4 animate-fade-in">
          <span className="bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
            PRANJAL GAIKWAD
          </span>
        </h1>
        <p className="text-xl md:text-3xl text-gray-200 mb-3 animate-fade-in-delay font-light tracking-wide">
          Electronics &amp; Telecommunication Engineering Student
        </p>
        <p className="text-base md:text-lg text-cyan-100/80 mb-8 animate-fade-in-delay-2">
          Machine Learning · Software Development · Embedded Systems · IoT 
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => scrollToSection('projects')}
            className="group px-7 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50"
          >
            View Technical Projects <ArrowUpRight size={18} className="inline ml-1" />
          </button>
          <a
            href="/resume/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 border border-white/50 text-white hover:bg-white/10 font-semibold rounded-full transition-colors"
          >
            <FileText size={18} className="inline mr-2" />
            Download Resume
          </a>
          <button
            onClick={() => scrollToSection('creative-work')}
            className="px-7 py-3 text-white/80 hover:text-cyan-300 font-medium transition-colors"
          >
            Video editing work
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown size={28} className="text-cyan-400" />
      </div>
    </section>
  );
};

export default Hero;