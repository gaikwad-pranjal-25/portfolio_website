import React from 'react';
import { Dialog, DialogContent, DialogTitle } from './ui/dialog';

const CertificatePreview = ({ certificate, title, onClose }) => {
  const isImage = /\.(png|jpe?g|webp)$/i.test(certificate);

  return (
    <Dialog open={Boolean(certificate)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-5xl max-h-[90vh] overflow-y-auto border-gray-700 bg-gray-950 pt-12 text-white">
        <DialogTitle className="pr-8 text-lg font-semibold text-cyan-300">
          {title}
        </DialogTitle>
        <div className="flex h-[70vh] min-h-[16rem] items-center justify-center">
          {isImage ? (
            <img
              src={certificate}
              alt={title}
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <iframe
              src={certificate}
              title={title}
              className="h-full w-full rounded-lg bg-white"
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CertificatePreview;
