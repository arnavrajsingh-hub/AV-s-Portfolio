import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, GraduationCap, Droplet, Shirt, ArrowRight, X, Palette, Menu, Github, Linkedin, Instagram, Mail, Calendar } from "lucide-react";
import React, { useRef, useState, useEffect } from "react";

// Photos for the journal
const JOURNAL_PHOTOS = [
  { id: 1, url: 'https://picsum.photos/seed/a1/500/600', size: 'w-[180px] h-[240px]', top: '15%', left: '10%' },
  { id: 2, url: 'https://picsum.photos/seed/a2/800/400', size: 'w-[280px] h-[160px]', top: '10%', left: '35%' },
  { id: 3, url: 'https://picsum.photos/seed/a3/600/600', size: 'w-[150px] h-[150px]', top: '25%', left: '60%' },
  { id: 4, url: 'https://picsum.photos/seed/a4/600/800', size: 'w-[200px] h-[260px]', top: '10%', left: '80%' },
  { id: 5, url: 'https://picsum.photos/seed/a5/500/700', size: 'w-[140px] h-[200px]', top: '45%', left: '20%' },
  { id: 6, url: 'https://picsum.photos/seed/a6/900/600', size: 'w-[320px] h-[220px]', top: '50%', left: '46%' },
  { id: 7, url: 'https://picsum.photos/seed/a7/600/900', size: 'w-[220px] h-[340px]', top: '55%', left: '85%' },
  { id: 8, url: 'https://picsum.photos/seed/a8/700/700', size: 'w-[240px] h-[240px]', top: '75%', left: '12%' },
  { id: 9, url: 'https://picsum.photos/seed/a9/500/300', size: 'w-[180px] h-[120px]', top: '80%', left: '40%' },
  { id: 10, url: 'https://picsum.photos/seed/a10/600/800', size: 'w-[200px] h-[260px]', top: '85%', left: '65%' },
  { id: 11, url: 'https://picsum.photos/seed/a11/600/600', size: 'w-[160px] h-[160px]', top: '25%', left: '90%' },
];

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[70vh] flex flex-col justify-center items-center text-center z-10 px-4 md:px-8 py-20 transition-colors duration-500">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }} className="w-full max-w-[1400px] mx-auto">
        <h1 className="text-[64px] md:text-[100px] lg:text-[130px] xl:text-[150px] leading-[1.0] mb-6 font-black text-transparent bg-clip-text tracking-tighter transition-colors duration-500"
            style={{ backgroundImage: 'linear-gradient(to bottom, var(--color-ink) 20%, transparent 140%)' }}>
          Stagnant is never good,<br />keep moving.
        </h1>
      </motion.div>
    </section>
  );
};

const IntroductionSection = () => {
  return (
    <section id="arnav" className="relative w-full h-[80vh] md:h-screen z-10 overflow-hidden bg-surface group">
      
      {/* Full Background Image */}
      {/* Note: I used a cinematic placeholder. Replace the src below with your uploaded image file path/URL! */}
      <motion.img 
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
        src="/arnav-founder.jpeg" 
        alt="Arnav Raj Singh"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000"
        referrerPolicy="no-referrer"
      />
      
      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none"></div>

      {/* Text Content */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
        className="absolute bottom-0 left-0 p-8 md:p-16 lg:px-[10%] lg:pb-[8%] z-20 flex flex-col"
      >
        <h2 className="text-[48px] md:text-[72px] lg:text-[88px] font-semibold leading-[1.0] text-white tracking-tight mb-4 drop-shadow-lg">
          Arnav Raj Singh
        </h2>
        <p className="text-[16px] md:text-[20px] lg:text-[22px] font-light text-white/90 leading-relaxed max-w-xl md:max-w-2xl drop-shadow-md">
          this is Arnav,an engineering student who builds tech projects, captures stories through photography, and explores everything that draws my attentions. When I'm not coding or behind a camera, you'll probably find me watching movies !
        </p>
      </motion.div>
    </section>
  );
};

const FilmSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="relative w-full h-screen cursor-pointer group bg-surface transition-colors duration-500" onClick={() => setIsPlaying(!isPlaying)}>
      <img 
        src="https://picsum.photos/seed/space-cinematic/1920/1080?blur=1" 
        alt="Cinematic placeholder"
        className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
      
      <div className={`absolute inset-0 bg-surface/60 backdrop-blur-sm transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] flex items-center justify-center ${isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
         
         <div className="flex items-center gap-6 md:gap-12 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]">
            <span className="text-[11px] md:text-[14px] font-thin uppercase tracking-[0.4em] text-ink/90 drop-shadow-sm transition-colors duration-500">
              Watch
            </span>
            
            <button className="w-[64px] h-[64px] md:w-[88px] md:h-[88px] rounded-full bg-glass border border-ink/20 text-ink flex items-center justify-center hover:bg-ink hover:text-inv transition-all duration-500 ease-out"
                    style={{ filter: 'drop-shadow(0 0 20px color-mix(in srgb, var(--color-accent) 40%, transparent))' }}>
              {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1.5" />}
            </button>

            <span className="text-[11px] md:text-[14px] font-thin uppercase tracking-[0.4em] text-ink/90 drop-shadow-sm transition-colors duration-500">
              the film
            </span>
         </div>
      </div>
    </section>
  );
};

const ProjectsSection = () => {
  const panels = [
    { 
      id: 1, 
      status: 'In Progress', 
      icon: GraduationCap, 
      title: 'CareerGuide',
      description: 'An intelligent academic pathmaker and career mentorship engine helping users navigate higher education with personalised visual paths.',
      tags: ['AI Roadmap', 'Next.js', 'Drizzle ORM', 'Tailwind CSS'],
      year: '2026'
    },
    { 
      id: 2, 
      status: 'In Progress', 
      icon: Droplet, 
      title: 'BloodConnect',
      description: 'A high-throughput, real-time donor dispatch system connecting municipal blood banks with active seekers inside sub-minutes.',
      tags: ['WebSockets', 'React', 'FastAPI', 'PostgreSQL'],
      year: '2026'
    },
    { 
      id: 3, 
      status: 'In Progress', 
      icon: Shirt, 
      title: 'WÆVE',
      description: 'A modular online display archive for sustainable material curation and high-contrast digital menswear collections.',
      tags: ['WebGL', 'Creative Tech', 'Shopify API', 'Tailwind'],
      year: '2025'
    },
  ];

  return (
    <section id="projects" className="relative w-full py-28 md:py-36 bg-surface text-ink z-10 flex flex-col items-center px-6 md:px-16 border-t border-b border-ink/5 transition-colors duration-500">
      <div className="w-full max-w-7xl">
         <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-4">
           <div>
             <h2 className="text-[12px] md:text-[14px] font-black tracking-[0.6em] text-ink/75 mb-3 block">
               [ PROJECT ARCHIVES ]
             </h2>
             <p className="text-[28px] md:text-[38px] lg:text-[44px] font-light tracking-tight text-ink/90 leading-tight">
               Engineering ideas into <span className="italic font-normal">tangible experiences</span>.
             </p>
             <p className="text-[13px] md:text-[15px] font-light tracking-wide text-ink/50 mt-3 md:mt-4 max-w-xl">
               A collection of my software engineering projects, applications, and technical experiments.
             </p>
           </div>
           <div className="text-[11px] font-mono tracking-[0.25em] text-ink/40 uppercase hidden md:block select-none">
             SOURCE_INDEX // 0{panels.length}_MODULES_BOUND
           </div>
         </div>
                  <div className="flex flex-col gap-6 md:gap-8">
            {panels.map((p) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group relative w-full min-h-[160px] md:min-h-[200px] py-8 md:py-10 bg-ink/[0.02] border border-ink/10 rounded-[32px] flex flex-col md:flex-row items-start md:items-center px-8 md:px-12 lg:px-16 overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-ink/[0.04] hover:border-red-500/30 hover:shadow-[0_20px_50px_rgba(239,68,68,0.08)]"
              >
                {/* Horizontal left-border highlight that animates */}
                <div className="absolute inset-y-0 left-0 w-[4px] bg-ink/10 group-hover:bg-red-500 group-hover:shadow-[0_0_15px_rgba(239,68,68,0.8)] transition-all duration-700 ease-out" />
                
                {/* Visual Icon section with elegant border and premium finishing in glowing red */}
                <div className="w-[64px] h-[64px] md:w-[84px] md:h-[84px] rounded-full bg-ink/[0.03] border border-ink/10 flex items-center justify-center shrink-0 group-hover:scale-[1.08] group-hover:bg-ink/[0.05] group-hover:border-red-500/40 group-hover:ring-4 group-hover:ring-red-500/10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-sm relative overflow-hidden">
                  {/* Premium inner ambient glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full blur-xs" />
                  <p.icon size={28} className="text-ink/50 group-hover:text-red-500 transition-all duration-500 relative z-10 transform group-hover:rotate-6" strokeWidth={2.2} />
                </div>

                {/* Main Content Info */}
                <div className="mt-6 md:mt-0 ml-0 md:ml-10 flex flex-col flex-1 gap-2.5">
                   <div className="flex items-center gap-2.5">
                     <span className="text-[10px] md:text-[11px] font-mono tracking-widest text-ink/35 uppercase select-none">
                       {p.year}
                     </span>
                     <span className="text-ink/20 select-none text-[10px] font-mono">•</span>
                     <h3 className="text-[20px] md:text-[28px] font-bold tracking-wide text-ink/80 group-hover:text-red-500 group-hover:drop-shadow-[0_0_12px_rgba(239,68,68,0.5)] transition-all duration-500">
                       {p.title}
                     </h3>
                   </div>
                   
                   <p className="text-[13px] md:text-[14px] font-light leading-relaxed text-ink/50 group-hover:text-ink/70 transition-colors duration-500 max-w-2xl">
                     {p.description}
                   </p>

                   {/* Technology Tags */}
                   <div className="flex flex-wrap gap-2 mt-2">
                     {p.tags.map((tag, idx) => (
                       <span key={idx} className="text-[9px] md:text-[10px] font-mono tracking-wider text-ink/40 bg-ink/[0.03] border border-ink/5 px-2.5 py-0.5 rounded-full uppercase group-hover:border-ink/10 group-hover:text-ink/60 transition-all duration-500">
                         {tag}
                       </span>
                     ))}
                   </div>
                </div>

                {/* Status Badges & Arrow Right */}
                <div className="flex items-center gap-6 mt-6 md:mt-0 ml-auto w-full md:w-auto justify-between md:justify-end shrink-0">
                  <div className="flex px-4 py-2 bg-ink/[0.03] border border-ink/10 rounded-full items-center gap-3 backdrop-blur-md group-hover:border-red-500/20 transition-all duration-700 shadow-sm">
                     <div className="w-1.5 h-1.5 rounded-full bg-accent group-hover:bg-red-500 animate-pulse transition-colors duration-500 shadow-[0_0_10px_var(--color-accent)] group-hover:shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
                     <span className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] font-medium text-ink/65 group-hover:text-red-500 transition-colors duration-500 font-mono">
                       {p.status}
                     </span>
                  </div>

                  <div className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hidden md:block">
                    <ArrowRight size={24} className="text-ink/40 group-hover:text-red-500 group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]" strokeWidth={1.5} />
                  </div>
                </div>

              </motion.div>
            ))}
         </div>
      </div>
    </section>
  );
};

const PhotographySection = ({ onImageSelect }: { onImageSelect: (url: string) => void }) => {
  return (
    <section id="gallery" className="relative w-full bg-surface transition-colors duration-500 z-10 py-16 md:py-24 border-b border-ink/5">
      
      {/* Desktop/Large Screen Gallery (Scattered Creative View) */}
      <div className="hidden lg:block relative w-full h-[100vh] overflow-hidden">
        {JOURNAL_PHOTOS.map((p) => (
          <motion.img 
            key={p.id}
            src={p.url} 
            whileHover={{ scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            onDoubleClick={() => onImageSelect(p.url)}
            className={`absolute object-cover rounded shadow-[0_20px_40px_rgba(0,0,0,0.8)] opacity-75 hover:opacity-100 cursor-pointer z-10 ${p.size}`}
            style={{ top: p.top, left: p.left, filter: 'drop-shadow(0 0 30px color-mix(in srgb, var(--color-ink) 25%, transparent))' }}
            referrerPolicy="no-referrer"
          />
        ))}

        {/* Fixed Center Content: Logo above text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20 gap-8">
           <div className="flex flex-col items-center gap-3.5 pointer-events-auto">
             <h2 className="text-[64px] md:text-[90px] font-black tracking-[12px] text-ink transition-colors duration-500"
                 style={{ filter: 'drop-shadow(0 0 30px color-mix(in srgb, var(--color-ink) 50%, transparent))' }}>
                ΛV
             </h2>
             <a
               href="https://instagram.com/see__av"
               target="_blank"
               rel="noopener noreferrer"
               className="group inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ink/[0.03] hover:bg-ink/[0.08] active:scale-95 border border-ink/10 hover:border-ink/25 text-ink/75 hover:text-ink transition-all duration-300 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
             >
               <Instagram size={13} className="stroke-[1.75] text-ink/60 group-hover:text-accent group-hover:scale-110 transition-transform duration-300" />
               <span className="text-[11px] font-mono tracking-widest uppercase font-medium">@see__av</span>
             </a>
           </div>
           <p className="text-[14px] md:text-[18px] font-medium text-ink/80 max-w-[450px] text-center leading-[1.8] tracking-widest pointer-events-auto transition-colors duration-500 selection:bg-accent selection:text-inv">
             <span className="block text-[9px] md:text-[10px] font-mono tracking-[0.3em] uppercase text-ink/40 select-none flex items-center justify-center gap-2">
               <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#6366F1] animate-pulse" />
               [ double-click any frame to view fullscreen ]
             </span>
           </p>
        </div>
      </div>

      {/* Mobile & Tablet Gallery (Responsive Dynamic Grid) */}
      <div className="lg:hidden block w-full px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10 flex flex-col items-center gap-3">
          <h2 className="text-[34px] sm:text-[42px] font-black tracking-[8px] text-ink transition-colors duration-500">
            ΛV
          </h2>
          <a
            href="https://instagram.com/see__av"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ink/[0.03] hover:bg-ink/[0.08] active:scale-95 border border-ink/10 text-ink/75 hover:text-ink transition-all duration-300 backdrop-blur-sm shadow-sm"
          >
            <Instagram size={12} className="stroke-[1.75] text-ink/60" />
            <span className="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase font-medium">@see__av</span>
          </a>
          <p className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] uppercase text-ink/40 mt-1">
            [ tap any frame to view fullscreen ]
          </p>
        </div>
        
        {/* Dynamic Mobile Layout: 2 columns on mobile, 3 columns on tablet */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {JOURNAL_PHOTOS.map((p) => (
            <motion.div
              key={p.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => onImageSelect(p.url)}
              className="relative aspect-3/4 rounded-2xl overflow-hidden cursor-pointer border border-ink/10 shadow-md bg-ink/[0.02] group"
            >
              <img 
                src={p.url} 
                alt="Gallery photo"
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-[9px] text-white font-mono tracking-widest uppercase bg-black/30 backdrop-blur-md px-2.5 py-1 rounded-full">
                  Expand
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
};
const PhotographySectionOldUnused = () => null;
const UnusedObsoletePhotographySec = ({ onImageSelect }: { onImageSelect: (url: string) => void }) => {
  return (
    <section id="gallery" className="relative w-full h-[80vh] md:h-[100vh] bg-surface overflow-hidden flex flex-col justify-center items-center z-10 transition-colors duration-500">
      
      {/* Scattered Stable Images */}
      {JOURNAL_PHOTOS.map((p) => (
        <motion.img 
          key={p.id}
          src={p.url} 
          whileHover={{ scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          onDoubleClick={() => onImageSelect(p.url)}
          className={`absolute object-cover rounded shadow-[0_20px_40px_rgba(0,0,0,0.8)] opacity-75 hover:opacity-100 cursor-pointer z-10 ${p.size}`}
          style={{ top: p.top, left: p.left, filter: 'drop-shadow(0 0 30px color-mix(in srgb, var(--color-ink) 25%, transparent))' }}
          referrerPolicy="no-referrer"
        />
      ))}

      {/* Fixed Center Content: Logo above text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20 gap-8">
         <h2 className="text-[64px] md:text-[90px] font-black tracking-[12px] text-ink transition-colors duration-500"
             style={{ filter: 'drop-shadow(0 0 30px color-mix(in srgb, var(--color-ink) 50%, transparent))' }}>
            ΛV
         </h2>
         <p className="text-[14px] md:text-[18px] font-medium text-ink/80 max-w-[450px] text-center leading-[1.8] tracking-widest pointer-events-auto transition-colors duration-500 selection:bg-accent selection:text-inv">
           <span className="block text-[9px] md:text-[10px] font-mono tracking-[0.3em] uppercase text-ink/40 select-none flex items-center justify-center gap-2">
             <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#6366F1] animate-pulse" />
             [ double-click any frame to view fullscreen ]
           </span>
         </p>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="relative w-full min-h-[60vh] flex flex-col justify-center items-center bg-surface overflow-hidden z-0 transition-colors duration-500 font-sans py-24 border-t border-ink/5">
      
      {/* Giant Background Typography */}
      <div className="absolute inset-x-0 bottom-[-5%] pointer-events-none z-10 flex justify-center items-end overflow-hidden select-none">
        <h1 
          className="text-[35vw] md:text-[32vw] font-semibold leading-[0.75] tracking-tight text-center transition-colors duration-500"
          style={{
            color: 'color-mix(in srgb, var(--color-ink) 12%, transparent)',
            transform: 'translateY(12%)',
          }}
        >
          Arnav
        </h1>
      </div>

      {/* Main Centered Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-8 max-w-2xl mx-auto gap-8">
        


        {/* Action Buttons: Mail Option */}
        <div className="flex justify-center items-center w-full">
          
          {/* Mail Option */}
          <a
            href="mailto:arnavraj5837@gmail.com"
            className="group relative flex items-center gap-4 px-8 py-4 bg-ink/[0.02] border border-ink/10 rounded-2xl hover:border-accent/40 hover:bg-ink/[0.04] transition-all duration-500 ease-out shadow-sm select-none"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-ink/[0.04] flex items-center justify-center border border-ink/5 group-hover:bg-accent/10 group-hover:border-accent/20 transition-all duration-500">
                <Mail size={18} className="text-ink/65 group-hover:text-accent transition-colors duration-500" strokeWidth={1.5} />
              </div>
              <div className="text-left">
                <span className="block text-[13px] font-medium text-ink/75 group-hover:text-ink transition-colors">Get in touch</span>
              </div>
            </div>
            <ArrowRight size={16} className="text-ink/30 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ml-4 group-hover:text-accent" strokeWidth={1.5} />
          </a>

        </div>

        <div className="flex flex-col items-center gap-1.5 mt-4">
          <p className="text-[13px] font-light text-ink/65 tracking-wide">
            by ΛV
          </p>
          <span className="text-[10px] font-mono tracking-[0.3em] text-ink/30 uppercase">
            © 2026 — All rights reserved
          </span>
        </div>

      </div>

    </footer>
  );
};

// --- Theme Selector Widget ---
const ThemeSelector = () => {
  const themes = [
    { id: 'midnight', label: 'Midnight', iconBg: 'bg-[#030712]', accentHex: 'border-[#3B82F6]/30' },
    { id: 'nord-light', label: 'Nord Light', iconBg: 'bg-[#F8FAFC]', accentHex: 'border-[#6366F1]/30' }
  ];

  const setTheme = (id: string) => {
    document.documentElement.setAttribute('data-theme', id === 'midnight' ? '' : id);
  };

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (!current) setTheme('midnight');
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-50 group">
      <div className="hidden group-hover:flex flex-col gap-2 mb-4 p-5 bg-surface/90 backdrop-blur-xl border border-ink/10 rounded-[20px] shadow-2xl transition-all">
        <div className="text-[9px] uppercase tracking-[0.3em] text-ink/40 font-bold mb-3 pl-1">Identities</div>
        {themes.map((t) => (
          <button 
            key={t.id} 
            onClick={() => setTheme(t.id)}
            className="flex items-center gap-4 px-4 py-3 text-ink/70 hover:text-ink hover:bg-ink/5 rounded-xl transition-colors text-[11px] font-bold tracking-[0.1em] uppercase"
          >
            <div className={`w-5 h-5 rounded-full border ${t.accentHex} ${t.iconBg} shadow-inner bg-clip-padding`} />
            {t.label}
          </button>
        ))}
      </div>
      
      <button className="w-14 h-14 rounded-full bg-surface border-2 border-ink/10 shadow-[0_10px_40px_rgba(0,0,0,0.3)] flex items-center justify-center text-ink hover:bg-ink hover:text-inv transition-all cursor-pointer hover:scale-110 active:scale-95 duration-300">
        <Palette size={22} />
      </button>
    </div>
  );
}

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full min-h-screen font-sans overflow-x-hidden transition-colors duration-500 bg-surface text-ink">
      
      {/* Zoom / Double Tap Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-surface/95 backdrop-blur-2xl cursor-zoom-out"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              onClick={() => setSelectedImage(null)} 
              className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center rounded-full bg-ink/5 border border-ink/10 text-ink/50 hover:text-ink hover:bg-ink/10 transition-colors"
            >
              <X size={24} />
            </button>
            <motion.img 
              src={selectedImage} 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }} 
              transition={{ type: "spring", bounce: 0.3, duration: 0.6 }} 
              className="max-w-[90vw] max-h-[90vh] object-contain rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] drop-shadow-[0_0_40px_color-mix(in_srgb,var(--color-ink)_20%,transparent)]" 
            />
          </motion.div>
        )}
      </AnimatePresence>

      <ThemeSelector />

      {/* Global Ambient Glow Background using Theme Variables */}
      <div className="fixed inset-0 overflow-hidden z-0 pointer-events-none">
         <div className="absolute top-[0%] left-[0%] w-[50%] h-[50%] blur-[100px] opacity-[0.12] transition-colors duration-500" 
              style={{ background: 'radial-gradient(circle, var(--color-accent-alt) 0%, transparent 60%)' }} />
         <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] blur-[100px] opacity-[0.1] transition-colors duration-500" 
              style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 60%)' }} />
      </div>

      <div className="relative z-10 w-full flex flex-col pt-24 md:pt-28">
        <header className={`w-full flex justify-between items-center fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          isScrolled 
            ? "py-4 md:py-5 px-6 md:px-12 bg-surface/75 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.15)]" 
            : "py-7 md:py-8 px-6 md:px-12 bg-transparent"
        }`}>
          <div className="flex items-center gap-6 md:gap-10">
            <div className="text-[28px] font-black tracking-[6px] text-ink transition-all duration-300 select-none"
                 style={{ filter: 'drop-shadow(0 0 20px color-mix(in srgb, var(--color-accent) 40%, transparent))' }}>
              ΛV
            </div>
            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-4 sm:gap-6 text-[10px] sm:text-[11px] font-bold tracking-[1.5px] sm:tracking-[2px] uppercase text-ink/70">
               <a href="#arnav" onClick={(e) => scrollToSection(e, 'arnav')} className="hover:text-ink transition-colors py-2 px-1">ARNAV</a>
               <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} className="hover:text-ink transition-colors py-2 px-1">PROJECT</a>
               <a href="#gallery" onClick={(e) => scrollToSection(e, 'gallery')} className="hover:text-ink transition-colors py-2 px-1">GALLERY</a>
               <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="hover:text-ink transition-colors py-2 px-1">CONTACT</a>
            </nav>
          </div>

          <div className="flex items-center gap-4 sm:gap-5 text-ink">
            {/* Social Icons - Hidden on small mobile to avoid crowding and ensure high quality spacing */}
            <div className="hidden sm:flex items-center gap-4 sm:gap-5">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform duration-300"
                 style={{ filter: 'drop-shadow(0 0 20px color-mix(in srgb, var(--color-accent) 40%, transparent))' }}
                 aria-label="LinkedIn">
                <Linkedin size={18} className="stroke-[1.5]" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform duration-300"
                 style={{ filter: 'drop-shadow(0 0 20px color-mix(in srgb, var(--color-accent) 40%, transparent))' }}
                 aria-label="GitHub">
                <Github size={18} className="stroke-[1.5]" />
              </a>
              <a href="https://instagram.com/see__av" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform duration-300"
                 style={{ filter: 'drop-shadow(0 0 20px color-mix(in srgb, var(--color-accent) 40%, transparent))' }}
                 aria-label="Instagram">
                <Instagram size={18} className="stroke-[1.5]" />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform duration-300 flex items-center justify-center animate-hover"
                 style={{ filter: 'drop-shadow(0 0 20px color-mix(in srgb, var(--color-accent) 40%, transparent))' }}
                 aria-label="X (Twitter)">
                <svg className="w-4 h-4 text-ink fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>

            {/* Mobile Menu Icon Button - Premium Touch Target (+44px space) */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-full bg-ink/[0.04] border border-ink/10 text-ink active:scale-95 transition-all cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </header>

        {/* Mobile Fullscreen Animated Menu Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-[100] bg-surface/98 backdrop-blur-2xl flex flex-col justify-between p-8 pt-24 font-sans select-none"
            >
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-7 right-6 w-11 h-11 rounded-full bg-ink/[0.04] border border-ink/10 flex items-center justify-center text-ink hover:bg-ink/10 cursor-pointer active:scale-95 transition-all"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
              
              <nav className="flex flex-col gap-6 justify-center items-start my-auto pl-4">
                <span className="text-[10px] font-mono tracking-[0.4em] text-ink/35 uppercase">[ Navigation ]</span>
                <a 
                  href="#arnav" 
                  onClick={(e) => { scrollToSection(e, 'arnav'); setIsMobileMenuOpen(false); }} 
                  className="text-[32px] sm:text-[40px] font-black tracking-tight text-ink/80 hover:text-ink active:scale-95 origin-left transition-all"
                >
                  ARNAV
                </a>
                <a 
                  href="#projects" 
                  onClick={(e) => { scrollToSection(e, 'projects'); setIsMobileMenuOpen(false); }} 
                  className="text-[32px] sm:text-[40px] font-black tracking-tight text-ink/80 hover:text-ink active:scale-95 origin-left transition-all"
                >
                  PROJECT
                </a>
                <a 
                  href="#gallery" 
                  onClick={(e) => { scrollToSection(e, 'gallery'); setIsMobileMenuOpen(false); }} 
                  className="text-[32px] sm:text-[40px] font-black tracking-tight text-ink/80 hover:text-ink active:scale-95 origin-left transition-all"
                >
                  GALLERY
                </a>
                <a 
                  href="#contact" 
                  onClick={(e) => { scrollToSection(e, 'contact'); setIsMobileMenuOpen(false); }} 
                  className="text-[32px] sm:text-[40px] font-black tracking-tight text-ink/80 hover:text-ink active:scale-95 origin-left transition-all"
                >
                  CONTACT
                </a>
              </nav>

              <div className="flex flex-col gap-6 pl-4 pb-8">
                <span className="text-[10px] font-mono tracking-[0.4em] text-ink/35 uppercase">[ Connect ]</span>
                <div className="flex items-center gap-6 text-ink/70">
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-ink active:scale-110 transition-transform duration-200">
                    <Linkedin size={22} className="stroke-[1.5]" />
                  </a>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-ink active:scale-110 transition-transform duration-200">
                    <Github size={22} className="stroke-[1.5]" />
                  </a>
                  <a href="https://instagram.com/see__av" target="_blank" rel="noopener noreferrer" className="hover:text-ink active:scale-110 transition-transform duration-200">
                    <Instagram size={22} className="stroke-[1.5]" />
                  </a>
                  <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-ink active:scale-110 transition-transform duration-200 flex items-center justify-center">
                    <svg className="w-5 h-5 text-current fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <HeroSection />
        <IntroductionSection />
        <FilmSection />
        <ProjectsSection />
        <PhotographySection onImageSelect={setSelectedImage} />
        <Footer />
      </div>
    </div>
  );
}
