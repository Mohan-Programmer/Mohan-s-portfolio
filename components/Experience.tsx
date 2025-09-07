import React from 'react';
import SectionWrapper from './SectionWrapper';
import { CheckCircleIcon } from './icons';

const TimelineItem: React.FC<{ title: string; company: string; duration: string; description: string[] }> = ({ title, company, duration, description }) => (
  <li className="mb-10 ml-6">
    <span className="absolute flex items-center justify-center w-8 h-8 bg-brand-light-dark rounded-full -left-4 ring-4 ring-brand-dark text-brand-accent">
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm2 2h4a1 1 0 010 2H8a1 1 0 010-2zm0 4h4a1 1 0 010 2H8a1 1 0 010-2zm0 4h2a1 1 0 010 2H8a1 1 0 010-2z" clipRule="evenodd"></path></svg>
    </span>
    <h3 className="flex items-center mb-1 text-lg font-semibold text-white">{title}</h3>
    <p className="block mb-2 text-sm font-normal leading-none text-slate-400">{company} | {duration}</p>
    <ul className="list-disc list-inside space-y-1 text-slate-400">
      {description.map((point, index) => (
        <li key={index}>{point}</li>
      ))}
    </ul>
  </li>
);

const Experience: React.FC = () => {
  return (
    <SectionWrapper id="experience" className="bg-brand-dark">
      <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Experience & Qualifications
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">My professional journey, certifications, and achievements.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        
        {/* Work Experience Timeline */}
        <div>
          <h3 className="text-2xl font-semibold text-white mb-6">Work Experience</h3>
          <ol className="relative border-l border-slate-700">                  
            <TimelineItem 
              title="Frontend Development Intern"
              company="Mean Tech, Salem"
              duration="Nov 2024 – Dec 2024"
              description={[
                "Developed responsive user interfaces using React.js.",
                "Optimized components for maximum performance.",
                "Collaborated in an Agile team environment.",
                "Used Git/GitHub for version control."
              ]}
            />
          </ol>
        </div>

        {/* Certs & Achievements */}
        <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">Certifications</h3>
              <div className="bg-brand-light-dark p-4 rounded-lg border border-slate-800">
                <h4 className="font-bold text-white">Full Stack Development</h4>
                <p className="text-sm text-slate-400">Simplilearn | May–Jul 2024</p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">Achievements & Extras</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircleIcon className="w-5 h-5 text-brand-accent mr-3 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">Active in coding challenges on LeetCode and Codeforces.</span>
                </li>
                 <li className="flex items-start">
                  <CheckCircleIcon className="w-5 h-5 text-brand-accent mr-3 mt-1 flex-shrink-0" />
                  <span className="text-slate-300">Attended workshops on AI, software development, and database management.</span>
                </li>
              </ul>
            </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Experience;
