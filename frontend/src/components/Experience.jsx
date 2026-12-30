import React, { useState } from 'react';
import { BriefcaseBusiness, CalendarDays, Eye, MapPin } from 'lucide-react';
import { experience } from '../data/mock';
import CertificatePreview from './CertificatePreview';

const Experience = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section id="experience" className="py-20 bg-black">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Experience
        </h2>
        <ol className="relative space-y-8 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-cyan-400 before:via-cyan-500/50 before:to-cyan-500/10 md:space-y-12 md:before:left-1/2 md:before:-translate-x-1/2">
          {experience.map((item, index) => {
            const cardOnRight = index % 2 === 1;

            return (
              <li
                key={item.id}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 md:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] md:gap-x-0"
              >
                <div
                  className={`hidden items-center md:flex ${
                    cardOnRight
                      ? 'md:col-start-1 md:row-start-1 md:justify-end md:pr-6'
                      : 'md:col-start-3 md:row-start-1 md:justify-start md:pl-6'
                  }`}
                >
                  <span className={`text-sm font-medium text-cyan-300 ${cardOnRight ? 'text-right' : 'text-left'}`}>
                    {item.period}
                  </span>
                </div>

                <div className="z-10 col-start-1 row-start-1 flex justify-center pt-5 md:col-start-2 md:pt-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/70 bg-gray-950 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.2)]">
                    <BriefcaseBusiness size={17} aria-hidden="true" />
                  </span>
                </div>

                <article
                  onClick={item.certificate ? () => setSelectedCertificate(item) : undefined}
                  onKeyDown={item.certificate ? (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedCertificate(item);
                    }
                  } : undefined}
                  role={item.certificate ? 'button' : undefined}
                  tabIndex={item.certificate ? 0 : undefined}
                  aria-haspopup={item.certificate ? 'dialog' : undefined}
                  aria-label={item.certificate ? `View certificate for ${item.role} at ${item.company}` : undefined}
                  className={`col-start-2 row-start-1 block rounded-xl border border-gray-800 bg-gray-900 p-5 transition-colors hover:border-cyan-500/60 md:p-6 ${
                    cardOnRight
                      ? 'md:col-start-3 md:pl-6'
                      : 'md:col-start-1 md:row-start-1 md:pr-6'
                  } ${item.certificate ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400' : ''}`}
                >
                  <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200 md:hidden">
                    <CalendarDays size={14} aria-hidden="true" />
                    {item.period}
                  </span>
                  <h3 className="text-lg font-semibold leading-snug text-white md:text-xl">
                    {item.role}
                  </h3>
                  <p className="mt-2 font-medium text-cyan-400">{item.company}</p>
                  {item.location && (
                    <p className="mt-2 inline-flex items-center gap-2 text-sm text-gray-400">
                      <MapPin size={15} aria-hidden="true" />
                      {item.location}
                    </p>
                  )}
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-gray-300">
                    {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                  {item.certificate && (
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyan-300">
                      View certificate
                      <Eye size={14} aria-hidden="true" />
                    </span>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
        {selectedCertificate && (
          <CertificatePreview
            certificate={selectedCertificate.certificate}
            title={`${selectedCertificate.role} — ${selectedCertificate.company}`}
            onClose={() => setSelectedCertificate(null)}
          />
        )}
      </div>
    </section>
  );
};

export default Experience;
