import React from 'react';
import SectionWrapper from './SectionWrapper';

const About: React.FC = () => {
  return (
    <SectionWrapper id="about" className="bg-transparent">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5 flex justify-center">
                 <div className="relative w-64 h-64 md:w-80 md:h-80">
                    <div className="absolute inset-0 bg-brand-light-dark rounded-full">
                        <img
                            src="https://picsum.photos/seed/mohan/400/400"
                            alt="Mohan Kumar"
                            className="rounded-full object-cover w-full h-full p-2"
                        />
                    </div>
                     <div className="absolute -inset-2 border-2 border-brand-accent/50 rounded-full animate-pulse"></div>
                </div>
            </div>
            <div className="md:col-span-7 text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    Hello! I'm Mohan Kumar
                </h2>
                <p className="text-lg text-slate-300 leading-relaxed max-w-xl mx-auto md:mx-0">
                    I'm a passionate and results-driven Software Developer specializing in building scalable and high-performance web applications. 
                    With a strong foundation in both frontend and backend technologies, I enjoy solving complex problems with efficient, elegant code. 
                    I thrive in collaborative environments and am always eager to learn and adapt to new technologies to drive innovation.
                </p>
            </div>
        </div>
    </SectionWrapper>
  );
};

export default About;