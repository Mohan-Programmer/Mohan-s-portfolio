import React, { useState, useEffect } from 'react';
import { MenuIcon, XIcon, GithubIcon, LinkedinIcon, EmailIcon } from './icons';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const navContent = (
    <>
      {navLinks.map((link) => (
        <a key={link.href} href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="text-slate-300 hover:text-brand-accent transition-colors duration-300 font-medium">
          {link.label}
        </a>
      ))}
    </>
  );

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-dark/80 shadow-lg backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex justify-between items-center h-20">
          <a href="#" className="text-xl font-bold text-white tracking-wider">Mohan Kumar</a>
          
          <nav className="hidden md:flex items-center space-x-8">
            {navContent}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a href="https://github.com/Mohan-Programmer" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors"><GithubIcon className="w-5 h-5" /></a>
            <a href="https://www.linkedin.com/in/mohan-kumar-5299802a6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app " target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors"><LinkedinIcon className="w-5 h-5" /></a>
            <a href="mailto:mohankumart884@gmail.com" className="text-slate-400 hover:text-white transition-colors"><EmailIcon className="w-5 h-5" /></a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
              {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-brand-light-dark pb-4">
          <nav className="flex flex-col items-center space-y-4 pt-4">
            {navContent}
            <div className="flex items-center space-x-6 pt-4">
              <a href="ttps://github.com/Mohan-Programmer" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors"><GithubIcon className="w-6 h-6" /></a>
              <a href="https://www.linkedin.com/in/mohan-kumar-5299802a6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app " target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors"><LinkedinIcon className="w-6 h-6" /></a>
              <a href="mailto:mohankumart884@gmail.com" className="text-slate-400 hover:text-white transition-colors"><EmailIcon className="w-6 h-6" /></a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;