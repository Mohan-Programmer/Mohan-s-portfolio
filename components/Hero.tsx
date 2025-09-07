import React from 'react';
import { ReactIcon, JavaIcon, JavaScriptIcon, SpringBootIcon } from './icons';

const FloatingIcon: React.FC<{ icon: React.ReactNode, className: string }> = ({ icon, className }) => (
    <div className={`absolute w-12 h-12 md:w-16 md:h-16 bg-brand-light-dark/50 rounded-full flex items-center justify-center backdrop-blur-sm ${className}`}>
        <div className="w-7 h-7 md:w-9 md:h-9 text-white">{icon}</div>
    </div>
);


const Hero: React.FC = () => {
    const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    };
     const resumeUrl ="https://mxmyhljyihrzcbwdmlew.supabase.co/storage/v1/object/public/portfolio-assects/MohanKumar_InternshalaResume-5.pdf.pdf";
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-12">
            <div className="container mx-auto max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    {/* Left Column - Text Content */}
                    <div className="text-center md:text-left">
                        <span className="inline-block bg-brand-accent/20 text-brand-accent font-semibold px-3 py-1 rounded-full text-sm mb-4">
                            Full-Stack Developer
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
                            Talk is cheap. <br /> Show me the code.
                        </h1>
                        <p className="text-lg text-slate-400 mb-8 max-w-md mx-auto md:mx-0">
                            I design and code beautifully simple things, and I love what I do. Building scalable, high-performance software solutions.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <a href="#contact" onClick={handleContactClick} className="font-semibold text-brand-accent border-2 border-brand-accent rounded-md py-3 px-8 transition-all duration-300 hover:bg-brand-accent hover:text-brand-dark">
                                LET'S CHAT!
                            </a>
                             <a  href={resumeUrl} download className="font-semibold text-slate-300 border-2 border-slate-600 rounded-md py-3 px-8 transition-all duration-300 hover:bg-slate-600 hover:text-white">
                                Download Resume
                            </a>
                        </div>
                    </div>

                    {/* Right Column - Image & Floating Icons */}
                    <div className="relative flex justify-center items-center h-80 md:h-full">
                        <div className="relative w-72 h-72 md:w-96 md:h-96">
                             <img
                                src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?q=80&w=1000&auto=format&fit=crop"
                                alt="Code on a screen"
                                className="rounded-full object-cover w-full h-full opacity-30"
                            />
                            <FloatingIcon icon={<ReactIcon />} className="top-0 left-1/4 animate-float" />
                            <FloatingIcon icon={<JavaIcon />} className="top-1/3 -left-4 animate-float animation-delay-1000" />
                            <FloatingIcon icon={<JavaScriptIcon />} className="top-1/2 right-0 animate-float animation-delay-2000" />
                            <FloatingIcon icon={<SpringBootIcon />} className="bottom-0 left-1/2 animate-float animation-delay-500" />
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                    100% { transform: translateY(0px); }
                }
                .animate-float {
                    animation: float 4s ease-in-out infinite;
                }
                .animation-delay-500 { animation-delay: 0.5s; }
                .animation-delay-1000 { animation-delay: 1s; }
                .animation-delay-2000 { animation-delay: 2s; }
            `}</style>
        </section>
    );
};

export default Hero;