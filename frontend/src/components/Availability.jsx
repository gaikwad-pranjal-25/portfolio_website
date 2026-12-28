import React from 'react';
import { BriefcaseBusiness, MapPin, Wifi } from 'lucide-react';

const opportunities = [
  { icon: BriefcaseBusiness, text: 'Open to internships, part-time, and full-time opportunities' },
  { icon: MapPin, text: 'Available for onsite roles in Pune' },
  { icon: Wifi, text: 'Also open to hybrid and remote opportunities' }
];

const Availability = () => (
  <section id="availability" className="py-16 bg-gray-900">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-cyan-500/30 bg-black/50 p-8 md:p-10">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
          Availability
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {opportunities.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-start gap-3 text-gray-300">
              <Icon size={20} className="text-cyan-400 mt-1 flex-shrink-0" aria-hidden="true" />
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Availability;
