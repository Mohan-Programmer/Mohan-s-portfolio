import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { EmailIcon, LinkedinIcon, GithubIcon } from './icons';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <SectionWrapper id="contact" className="bg-brand-light-dark/30">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">
        Get In Touch
      </h2>
      <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
        I'm currently open to new opportunities and collaborations. My inbox is always open, feel free to reach out!
      </p>
      <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-brand-light-dark p-8 rounded-lg border border-slate-800">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="sr-only">Name</label>
                <input type="text" id="name" name="name" placeholder="Your Name" required value={formData.name} onChange={handleChange} className="w-full bg-brand-dark border border-slate-700 rounded-md p-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all" />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input type="email" id="email" name="email" placeholder="Your Email" required value={formData.email} onChange={handleChange} className="w-full bg-brand-dark border border-slate-700 rounded-md p-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all" />
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea id="message" name="message" placeholder="Your Message" required rows={5} value={formData.message} onChange={handleChange} className="w-full bg-brand-dark border border-slate-700 rounded-md p-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all"></textarea>
            </div>
            <button type="submit" className="w-full bg-brand-accent hover:bg-opacity-80 text-brand-dark font-bold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg shadow-brand-accent/20">
              Send Message
            </button>
            {submitted && <p className="text-center mt-4 text-green-400">Thank you! Your message has been sent.</p>}
          </form>
          <div className="flex justify-center items-center space-x-6 mt-8">
            <a href="mailto:mohankumart884@gmail.com" className="inline-flex items-center space-x-3 text-slate-300 hover:text-brand-accent transition-colors">
                <EmailIcon className="w-6 h-6"/>
                <span className="hidden sm:inline">Email</span>
            </a>
            <a href="https://www.linkedin.com/in/mohan-kumar-5299802a6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app " target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-3 text-slate-300 hover:text-brand-accent transition-colors">
                <LinkedinIcon className="w-6 h-6"/>
                <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a href="https://github.com/Mohan-Programmer" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-3 text-slate-300 hover:text-brand-accent transition-colors">
                <GithubIcon className="w-6 h-6"/>
                <span className="hidden sm:inline">GitHub</span>
            </a>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;