import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Mail, 
  MapPin, 
  Phone, 
  Code, 
  Cpu, 
  Brain, 
  Users, 
  Terminal,
  Shield,
  Linkedin
} from 'lucide-react';
import { CyberBackground } from './components/CyberBackground';
import { SkillCard } from './components/SkillCard';
import { ProjectCard } from './components/ProjectCard';
import { TimelineItem } from './components/TimelineItem';
import { LoadingScreen } from './components/LoadingScreen';
import { Magnetic } from './components/Magnetic';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-neon-cyan/30 selection:text-white">
      <CyberBackground />
      
      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 z-[9998] opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} />
      
      {/* Loading Overlay */}
      <AnimatePresence>
        {!isLoaded && (
          <LoadingScreen onComplete={() => setIsLoaded(true)} />
        )}
      </AnimatePresence>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={isLoaded ? { y: 0, opacity: 1 } : { y: -50, opacity: 0 }}
        transition={{ delay: 0.4, duration: 0.6, ease: "circOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-6 glass-panel border-b border-white/5 backdrop-blur-xl"
      >
        <Magnetic>
          <a href="#about" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-neon-cyan/10 border border-neon-cyan/20 rounded-2xl flex items-center justify-center font-display text-neon-cyan font-bold group-hover:bg-neon-cyan group-hover:text-slate-900 transition-all duration-150 shadow-[0_0_15px_rgba(34,211,238,0.2)]">P</div>
            <span className="font-display text-base font-semibold tracking-tight group-hover:text-neon-cyan transition-colors duration-150">Palak Nyati</span>
          </a>
        </Magnetic>
        
        <div className="hidden md:flex gap-10">
          {['About', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
            <Magnetic key={item}>
              <a 
                href={`#${item.toLowerCase()}`}
                className="relative text-sm font-display font-medium tracking-tight hover:text-neon-cyan transition-colors duration-150 group px-2 py-1"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-neon-cyan transition-all duration-150 group-hover:w-full" />
              </a>
            </Magnetic>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-white/20 hover:text-neon-cyan hover:border-neon-cyan transition-all duration-150 cursor-pointer">
            <Shield size={18} />
          </div>
        </div>
      </motion.nav>

      <main className="container mx-auto px-6 pt-32">
        {/* Hero Section */}
        <section id="about" className="min-h-[90vh] flex flex-col justify-center items-start relative">
          <motion.div
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.8
                }
              }
            }}
            className="relative z-10"
          >
            <motion.div 
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 }
              }}
              className="flex items-center gap-3 text-neon-cyan/80 mb-8"
            >
              <div className="h-[1px] w-8 bg-neon-cyan" />
              <span className="text-sm font-display font-bold tracking-[0.3em] uppercase">Software Engineer & Designer</span>
            </motion.div>
            
            <motion.div
              style={{
                x: (mousePos.x - window.innerWidth / 2) * 0.02,
                y: (mousePos.y - window.innerHeight / 2) * 0.02,
              }}
            >
              <motion.h1 
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="text-5xl md:text-7xl lg:text-9xl font-display font-black leading-[0.9] mb-10"
              >
                <span className="block text-white/95 relative group cursor-default overflow-hidden">
                  <span className="relative z-10 group-hover:text-neon-cyan transition-colors duration-200">Palak</span>
                  <motion.span 
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.4, ease: "circOut" }}
                    className="absolute inset-0 bg-white/10 skew-x-12 pointer-events-none"
                  />
                </span>
                <span className="text-neon-cyan block relative group cursor-default overflow-hidden">
                  <span className="relative z-10 group-hover:text-white transition-colors duration-200">Nyati</span>
                  <motion.span 
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.4, ease: "circOut" }}
                    className="absolute inset-0 bg-neon-pink/20 skew-x-12 pointer-events-none"
                  />
                </span>
              </motion.h1>
            </motion.div>
            
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              className="max-w-2xl"
            >
              <p className="text-xl md:text-2xl font-sans text-white/50 leading-relaxed mb-12">
                Engineering <span className="text-neon-cyan font-semibold">Digital Experiences</span>. 
                Specializing in <span className="text-neon-pink font-semibold">C/Python</span> architecture and 
                <span className="text-neon-green font-semibold">Neural-Logic</span> problem solving.
              </p>
              
              <div className="flex flex-wrap gap-10 items-center">
                <Magnetic>
                  <a href="#contact" className="cyber-button px-12 py-5 text-xl group">
                    <span className="relative z-10">Get in Touch</span>
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </a>
                </Magnetic>
                <div className="flex gap-10 items-center">
                  <Magnetic>
                    <a href="mailto:nyatipalak@gmail.com" className="text-white/20 hover:text-neon-cyan transition-all"><Mail size={32} /></a>
                  </Magnetic>
                  <Magnetic>
                    <a href="https://github.com/nyatipalak" target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-neon-cyan transition-all"><Github size={32} /></a>
                  </Magnetic>
                  <Magnetic>
                    <a href="https://www.linkedin.com/in/palak-nyati" target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-neon-cyan transition-all"><Linkedin size={32} /></a>
                  </Magnetic>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          >
            <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em]">Scroll to Explore</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-neon-cyan to-transparent" />
          </motion.div>
        </section>

        {/* Skills Section */}
        <motion.section 
          id="skills" 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "circOut" }}
          className="py-40"
        >
          <div className="flex flex-col items-center mb-24 text-center">
            <h2 className="text-5xl md:text-6xl font-display font-black mb-8 heading-styled">Expertise</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <SkillCard name="C Architecture" icon={<Code size={36} />} delay={0.1} />
            <SkillCard name="Python Logic" icon={<Cpu size={36} />} delay={0.2} />
            <SkillCard name="Neural Solving" icon={<Brain size={36} />} delay={0.3} />
            <SkillCard name="Swarm Collab" icon={<Users size={36} />} delay={0.4} />
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section 
          id="projects" 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "circOut" }}
          className="py-40"
        >
          <div className="flex flex-col items-start mb-24">
            <h2 className="text-5xl md:text-6xl font-display font-black mb-8 heading-styled">Projects</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <ProjectCard 
              title="Elder_Link AI" 
              description="A sophisticated neural-companion framework designed to augment memory retention in senior citizens. Implemented during College_Hack_01 with high-fidelity interaction models."
              tags={['Neural_Net', 'UI_UX', 'Bio_Tech', 'Hackathon']}
              delay={0.1}
            />
            <ProjectCard 
              title="Nexus_Clones" 
              description="High-performance architectural reconstructions of industry-standard digital interfaces. Focused on sub-millisecond responsiveness and pixel-perfect rendering."
              tags={['React_Core', 'Tailwind_FX', 'Nexus_UI', 'Clones']}
              delay={0.2}
            />
          </div>
        </motion.section>

        {/* Education Section */}
        <motion.section 
          id="education" 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "circOut" }}
          className="py-40"
        >
          <div className="flex flex-col items-start mb-24">
            <h2 className="text-5xl md:text-6xl font-display font-black mb-8 heading-styled">Education</h2>
          </div>
          
          <div className="max-w-4xl glass-panel p-12 md:p-20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-cyan/5 rounded-full blur-[100px] group-hover:bg-neon-cyan/10 transition-colors" />
            <TimelineItem 
              year="2025 - 2029"
              title="B.E. Computer Science"
              institution="Pvpit Bavdhan // Pune_Sector"
            />
            <TimelineItem 
              year="2024 - 2025"
              title="HSC // CBSE_CORE"
              institution="Central_Board_Sector"
              grade="76%"
            />
            <TimelineItem 
              year="2022 - 2023"
              title="SSC // CBSE_CORE"
              institution="Central_Board_Sector"
              grade="91%"
              isLast
            />
          </div>
        </motion.section>

        <motion.section 
          id="contact" 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "circOut" }}
          className="py-40 mb-40"
        >
          <div className="relative glass-panel p-12 md:p-24 overflow-hidden group">
            <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity animate-float">
              <Shield size={300} className="text-neon-cyan" />
            </div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24">
              <div>
                <h2 className="text-5xl md:text-6xl font-display font-black mb-10 heading-styled">Let's Connect</h2>
                <p className="text-xl text-white/40 mb-16 font-sans leading-relaxed max-w-md">
                  I'm always open to new opportunities, collaborations, or just a friendly chat about technology.
                </p>
                
                <div className="space-y-10">
                  <Magnetic>
                    <div className="flex items-center gap-8 group/item cursor-pointer">
                      <div className="w-16 h-16 glass-panel flex items-center justify-center text-neon-cyan group-hover/item:bg-neon-cyan group-hover/item:text-slate-900 transition-all shadow-[0_0_20px_rgba(34,211,238,0.1)]">
                        <Mail size={28} />
                      </div>
                      <p className="text-xl font-display font-bold group-hover/item:text-neon-cyan transition-colors">nyatipalak@gmail.com</p>
                    </div>
                  </Magnetic>
                  
                  <Magnetic>
                    <div className="flex items-center gap-8 group/item cursor-pointer">
                      <div className="w-16 h-16 glass-panel flex items-center justify-center text-neon-cyan group-hover/item:bg-neon-cyan group-hover/item:text-slate-900 transition-all shadow-[0_0_20px_rgba(34,211,238,0.1)]">
                        <Phone size={28} />
                      </div>
                      <p className="text-xl font-display font-bold group-hover/item:text-neon-cyan transition-colors">+91 9545749859</p>
                    </div>
                  </Magnetic>
                  
                  <Magnetic>
                    <div className="flex items-center gap-8 group/item cursor-pointer">
                      <div className="w-16 h-16 glass-panel flex items-center justify-center text-neon-cyan group-hover/item:bg-neon-cyan group-hover/item:text-slate-900 transition-all shadow-[0_0_20px_rgba(34,211,238,0.1)]">
                        <MapPin size={28} />
                      </div>
                      <p className="text-xl font-display font-bold group-hover/item:text-neon-cyan transition-colors">Pune, India</p>
                    </div>
                  </Magnetic>
                </div>
              </div>
              
              <div className="flex flex-col justify-center">
                <div className="glass-panel p-10 border-white/5 bg-white/[0.02]">
                  <div className="flex flex-col gap-8">
                    <div className="flex flex-col gap-3">
                      <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em]">Status</span>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse shadow-[0_0_10px_rgba(119,221,119,0.8)]" />
                        <span className="text-sm font-display font-bold text-neon-green">AVAILABLE FOR PROJECTS</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em]">Current Sector</span>
                      <span className="text-sm font-display font-bold text-white/80">PUNE // MH_INDIA</span>
                    </div>
                    <Magnetic>
                      <button className="w-full py-5 bg-neon-cyan text-slate-900 font-display font-black tracking-[0.2em] hover:bg-white transition-colors shadow-[0_0_30px_rgba(34,211,238,0.3)]">
                        DOWNLOAD CV
                      </button>
                    </Magnetic>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="py-20 border-t border-white/5 bg-black/60 relative overflow-hidden">
        <div className="absolute inset-0 tron-grid opacity-10" />
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-neon-cyan/10 border border-neon-cyan/20 rounded-xl flex items-center justify-center font-display text-neon-cyan text-sm font-bold">P</div>
            <div className="flex flex-col">
              <span className="text-xs font-display font-medium text-white/60">© 2026 Palak Nyati</span>
              <span className="text-[10px] font-sans text-white/20">Built with Passion & Precision</span>
            </div>
          </div>
          
          <div className="flex gap-10">
            <a href="https://github.com/nyatipalak" target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-neon-cyan transition-all hover:scale-125"><Github size={24} /></a>
            <a href="https://www.linkedin.com/in/palak-nyati" target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-neon-cyan transition-all hover:scale-125"><Linkedin size={24} /></a>
            <a href="mailto:nyatipalak@gmail.com" className="text-white/20 hover:text-neon-cyan transition-all hover:scale-125"><Mail size={24} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
