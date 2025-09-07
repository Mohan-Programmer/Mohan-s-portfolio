import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark py-6 text-center border-t border-slate-800">
      <div className="container mx-auto max-w-6xl px-4">
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Mohan Kumar. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;