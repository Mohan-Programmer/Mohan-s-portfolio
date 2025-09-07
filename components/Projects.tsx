import React, { useState, useEffect, useRef } from 'react';
import SectionWrapper from './SectionWrapper';
import { GithubIcon, ExternalLinkIcon, ReactIcon, JavaIcon, SpringBootIcon, MySQLIcon, MongoDBIcon, SecureWorkflowIcon, AiMlIcon } from './icons';

interface Project {
  title: string;
  description: string;
  stack: string[];
  githubLink: string;
  demoLink?: string;
}

const projects: Project[] = [
  {
    title: 'ChronoDB',
    description: 'An advanced version control system for databases, allowing seamless schema migration and data versioning.',
    stack: ['React', 'Java', 'Spring Boot', 'MySQL'],
    githubLink: 'https://github.com',
  },
  {
    title: 'Blood Management System',
    description: 'A critical system for managing donor registrations and patient blood requests with secure, role-based workflows.',
    stack: ['Java', 'MySQL', 'Secure Workflows'],
    githubLink: 'https://github.com',
  },
  {
    title: 'LeetCoach',
    description: 'An AI-powered interview preparation platform providing personalized coding challenges and feedback.',
    stack: ['Spring Boot', 'MongoDB', 'AI/ML'],
    githubLink: 'https://github.com',
  },
];

const techIcons: { [key: string]: React.ReactNode } = {
  'React': <ReactIcon />,
  'Java': <JavaIcon />,
  'Spring Boot': <SpringBootIcon />,
  'MySQL': <MySQLIcon />,
  'MongoDB': <MongoDBIcon />,
  'Secure Workflows': <SecureWorkflowIcon />,
  'AI/ML': <AiMlIcon />,
};

const ProjectCard: React.FC<Project & { isVisible: boolean, index: number }> = ({ title, description, stack, githubLink, demoLink, isVisible, index }) => (
  <div 
    className={`bg-brand-light-dark rounded-lg p-6 flex flex-col justify-between group transform transition-all duration-500 ease-out hover:scale-[1.03] hover:shadow-2xl hover:shadow-brand-accent/20 border border-slate-700 hover:border-brand-accent/30 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
    style={{ transitionDelay: `${index * 100}ms` }}
  >
    <div>
       <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-white group-hover:text-brand-accent transition-colors duration-300">{title}</h3>
          <div className="flex items-center space-x-4">
            <a href={githubLink} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors duration-300"><GithubIcon className="w-5 h-5" /></a>
            {demoLink && <a href={demoLink} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors duration-300"><ExternalLinkIcon className="w-5 h-5" /></a>}
          </div>
      </div>
      <p className="text-slate-400 mb-6 text-sm leading-relaxed">{description}</p>
    </div>
    <div className="flex flex-wrap gap-x-4 gap-y-2">
      {stack.map((tech) => (
        <div key={tech} className="flex items-center space-x-2">
          <div className="w-5 h-5 text-slate-400">{techIcons[tech]}</div>
          <span className="text-slate-300 text-xs font-medium">{tech}</span>
        </div>
      ))}
    </div>
  </div>
);

const Projects: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <SectionWrapper id="projects" className="bg-brand-dark">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">
        Latest Works
      </h2>
      <p className="text-center text-slate-400 mb-12">Perfect solutions for digital experience.</p>
      <div ref={sectionRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} {...project} isVisible={isVisible} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Projects;