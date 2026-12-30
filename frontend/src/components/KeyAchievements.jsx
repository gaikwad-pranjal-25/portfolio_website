import React, { useState } from 'react';
import { Award, Eye } from 'lucide-react';
import { achievements } from '../data/mock';
import CertificatePreview from './CertificatePreview';

const KeyAchievements = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section id="achievements" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Key Achievements
        </h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item) => (
            <article
              key={item.id}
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
              aria-label={item.certificate ? `View certificate for ${item.title}` : undefined}
              className={`bg-black/50 border border-gray-800 rounded-xl p-6 hover:border-cyan-500/60 transition-colors ${
                item.certificate ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400' : ''
              }`}
            >
              <Award size={24} className="text-cyan-400 mb-4" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.description}</p>
              {item.certificate && (
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyan-300">
                  View certificate
                  <Eye size={14} aria-hidden="true" />
                </span>
              )}
            </article>
          ))}
        </div>
        {selectedCertificate && (
          <CertificatePreview
            certificate={selectedCertificate.certificate}
            title={selectedCertificate.title}
            onClose={() => setSelectedCertificate(null)}
          />
        )}
      </div>
    </section>
  );
};

export default KeyAchievements;
