import React from 'react';
import SectionWrapper from './SectionWrapper';
import { CodeIcon, ServerIcon, ToolIcon, HtmlIcon, CssIcon, BootstrapIcon, JavaScriptIcon, ReactIcon, JavaIcon, SpringBootIcon, MySQLIcon, MongoDBIcon, RestApiIcon, GitIcon, GithubIcon, EclipseIcon, VscodeIcon } from './icons';

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
  skills: { name: string; icon: React.ReactNode }[];
}

const services: Service[] = [
  {
    title: 'Frontend Development',
    description: 'Creating beautiful, responsive, and performant user interfaces with modern web technologies.',
    icon: <CodeIcon />,
    skills: [
      { name: 'HTML', icon: <HtmlIcon /> },
      { name: 'CSS', icon: <CssIcon /> },
      { name: 'Bootstrap', icon: <BootstrapIcon /> },
      { name: 'JavaScript', icon: <JavaScriptIcon /> },
      { name: 'React.js', icon: <ReactIcon /> },
    ]
  },
  {
    title: 'Backend & Databases',
    description: 'Building robust, scalable, and secure server-side applications, APIs, and databases.',
    icon: <ServerIcon />,
    skills: [
      { name: 'Java', icon: <JavaIcon /> },
      { name: 'Spring Boot', icon: <SpringBootIcon /> },
      { name: 'MySQL', icon: <MySQLIcon /> },
      { name: 'MongoDB', icon: <MongoDBIcon /> },
      { name: 'REST APIs', icon: <RestApiIcon /> },
    ]
  },
  {
    title: 'Tools & Workflow',
    description: 'Utilizing modern tools and best practices for an efficient and seamless development workflow.',
    icon: <ToolIcon />,
    skills: [
      { name: 'Git', icon: <GitIcon /> },
      { name: 'GitHub', icon: <GithubIcon /> },
      { name: 'Eclipse', icon: <EclipseIcon /> },
      { name: 'VS Code', icon: <VscodeIcon /> },
    ]
  },
];

const ServiceCard: React.FC<Service> = ({ title, description, icon, skills }) => (
  <div className="bg-brand-light-dark p-6 rounded-lg border border-slate-800 h-full flex flex-col group transition-all duration-300 ease-in-out hover:border-brand-accent/50 hover:scale-[1.02] hover:shadow-2xl hover:shadow-brand-accent/10">
    <div className="flex justify-between items-start mb-4">
      <h3 className="text-xl font-bold text-white transition-colors group-hover:text-brand-accent">{title}</h3>
      <div className="text-brand-accent w-6 h-6 transition-transform group-hover:scale-110">{icon}</div>
    </div>
    <p className="text-slate-400 mb-6 flex-grow">{description}</p>
    <div className="border-t border-slate-700 pt-4">
       <p className="text-sm font-semibold text-slate-300 mb-3">Technologies:</p>
       <div className="flex flex-wrap gap-x-6 gap-y-3">
         {skills.map(skill => (
            <div key={skill.name} className="flex items-center space-x-2">
                <div className="w-5 h-5">{skill.icon}</div>
                <span className="text-slate-300 text-sm">{skill.name}</span>
            </div>
         ))}
       </div>
    </div>
  </div>
);

const Skills: React.FC = () => {
  return (
    <SectionWrapper id="skills" className="bg-brand-light-dark/30">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
        What I Do
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Skills;