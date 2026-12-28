import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gray-400">
            © {currentYear} <span className="text-cyan-400 font-semibold">Pranjal Gaikwad</span>. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Engineering ideas into practical solutions
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;