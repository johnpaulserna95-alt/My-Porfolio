/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  ArrowRight, 
  ArrowUpRight, 
  Network, 
  Brain, 
  ShieldCheck, 
  MoveRight,
  Home as HomeIcon,
  LayoutGrid,
  History,
  Send as SendIcon
} from "lucide-react";
import { useRef } from "react";
import { Project, ExperienceItem, Capability } from "./types";

const capabilities: Capability[] = [
  {
    id: "infra",
    title: "System Infrastructure",
    description: "Designing high-availability server ecosystems and cloud hybrid architectures that scale.",
    icon: "Network",
    linkText: "Explore Stack"
  },
  {
    id: "ai",
    title: "AI Automation",
    description: "Integrating machine learning models to automate routine IT tasks and predictive maintenance.",
    icon: "Brain",
    linkText: "View Models"
  },
  {
    id: "transform",
    title: "Transformation",
    description: "Modernizing legacy systems through secure protocols and intelligent orchestration.",
    icon: "ShieldCheck",
    linkText: "See Strategy"
  }
];

const projects: Project[] = [
  {
    id: "nexus",
    title: "Project Nexus",
    category: "Infrastructure",
    number: "01",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0mC1HCapNp-GAEXzZJXtESEEWiZsPev27-vgscs_kUy8oGGCIIb11wcdVovOB3CXLLTUTtnzmYByAHd7iLzy4obk5nCJzVLdvE0EOm1awIx4L1VEFtyO7cWFlgUJOc1cKeNX_Hv1e68Kdb1vGW52LhihtfyFHrX3iOA1abQqzyaH_lSS9HvgWImrxX4kSlXv7xpCZs_NQdtGuKGtd7zjPzMR3TOq3TpubtunmE4FmuoWblBjVVvLFveXz4rD6uh0k60vbImu0sSFR"
  },
  {
    id: "intellinode",
    title: "IntelliNode v2",
    category: "AI",
    number: "02",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBj_7Zz08bs_OuWHQe8_a1cmoIFwk_pKfqKuzqqBq1-N8Fjysz-qmwdEdWTp1SvXs9lGYTw4OJ5wSjZhgXp_D9KdwtqJWLTlFeT_CpL9Wllvv4g4hrkkw0BgilbL3byrJRJljARtDIvi2J8RZzTJdG6Wv-Inax-ONOFD95Iqtc-Wby0elvCCRHNYAVS9ELpkzN8QCl0CcTNNPLF-X2Ollv3xINiDNv8IAr3P3nUHbljomrc35Ste8ZG-Ri3ajpz_u2owHIwQb-9MfO6"
  }
];

const experience: ExperienceItem[] = [
  {
    id: "sr-it",
    title: "Senior IT Specialist",
    period: "2022 — Present",
    description: "Leading the digital transformation of enterprise ecosystems, focusing on AI-driven automation and secure cloud scaling.",
    isCurrent: true
  },
  {
    id: "sys-admin",
    title: "Systems Administrator",
    period: "2019 — 2022",
    description: "Managed complex network architectures and server clusters ensuring 99.9% uptime."
  },
  {
    id: "it-support",
    title: "IT Support Analyst",
    period: "2017 — 2019",
    description: "Foundational technical support while developing automated scripting tools."
  }
];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, -100]);
  const logoOpacity = useTransform(scrollY, [400, 500], [0, 1]);

  return (
    <div className="relative" ref={containerRef}>
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-[100] glass-nav border-b border-outline-variant/10">
        <div className="flex justify-between items-center px-8 py-5 max-w-7xl mx-auto">
          <div className="relative w-48 h-10 flex items-center">
            <motion.a 
              style={{ opacity: logoOpacity }}
              className="absolute left-0 font-headline font-bold tracking-tighter text-2xl text-primary" 
              href="#"
            >
              JOHN PAUL SERNA
            </motion.a>
          </div>
          <div className="hidden md:flex items-center gap-12">
            <a className="font-headline text-sm tracking-widest uppercase text-on-surface-variant hover:text-secondary transition-colors" href="#works">Works</a>
            <a className="font-headline text-sm tracking-widest uppercase text-on-surface-variant hover:text-secondary transition-colors" href="#experience">Experience</a>
            <a className="font-headline text-sm tracking-widest uppercase text-on-surface-variant hover:text-secondary transition-colors" href="#pillars">Architecture</a>
          </div>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-secondary text-white font-headline text-sm font-medium rounded-full hover:bg-tertiary transition-all duration-500 hover:shadow-lg active:scale-95">
            Contact Me
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center bg-background overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
              <div className="absolute inset-0 border border-secondary/10 rounded-full animate-[spin_60s_linear_infinite]"></div>
              <div className="absolute inset-20 border border-secondary/5 rounded-[30%] animate-[spin_40s_linear_infinite_reverse]"></div>
              <div className="absolute inset-40 border-2 border-dashed border-secondary/5 rounded-full animate-[spin_100s_linear_infinite]"></div>
            </div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div 
                style={{ opacity: heroOpacity, y: heroY }}
                className="lg:col-span-8"
              >
                <span className="font-headline text-[10px] tracking-[0.4em] uppercase text-secondary font-bold mb-8 block">Information Technology Specialist</span>
                <div className="relative mb-12">
                  <h1 className="font-headline text-6xl md:text-8xl lg:text-[11rem] font-bold tracking-tighter text-primary leading-[0.85]">
                    JOHN PAUL<br/>SERNA
                  </h1>
                </div>
                <div className="max-w-2xl mt-12">
                  <p className="font-body text-2xl md:text-3xl font-light text-on-surface-variant leading-relaxed tracking-tight">
                    Leveraging <span className="text-secondary font-medium border-b border-secondary/20">system infrastructure</span> to lead <span className="text-secondary font-medium border-b border-secondary/20">AI automation</span> initiatives.
                  </p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ rotate: 6, scale: 0.9, opacity: 0 }}
                animate={{ rotate: 6, scale: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="lg:col-span-4 flex justify-end"
              >
                <div className="relative w-72 h-72 md:w-96 md:h-96 bg-white/40 backdrop-blur-xl rounded-3xl border border-white/50 shadow-2xl flex items-center justify-center group hover:rotate-12 transition-transform duration-1000">
                  <LayoutGrid className="w-32 h-32 text-secondary/30 stroke-[1px] group-hover:scale-110 transition-transform duration-1000" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="relative z-20 py-32 md:py-40 px-8 bg-surface-container-low min-h-screen flex items-center" id="pillars">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
              <div className="max-w-xl">
                <span className="font-headline text-[10px] tracking-[0.4em] uppercase text-secondary font-bold mb-4 block">01 / Capabilities</span>
                <h2 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-primary leading-tight">Architectural Pillars</h2>
              </div>
              <p className="text-on-surface-variant text-xl font-light max-w-sm leading-relaxed border-l-2 border-secondary/20 pl-8">
                Redefining infrastructure through intelligence, security, and absolute reliability.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {capabilities.map((cap) => (
                <motion.div 
                  key={cap.id}
                  whileHover={{ y: -8 }}
                  className="group bg-white p-12 rounded-[2rem] relative overflow-hidden border border-black/5 shadow-sm hover:shadow-xl transition-all duration-500"
                >
                  <div className="w-16 h-16 bg-surface-container-low rounded-2xl flex items-center justify-center mb-12 group-hover:bg-secondary group-hover:text-white transition-all duration-500">
                    {cap.icon === "Network" && <Network className="w-8 h-8" />}
                    {cap.icon === "Brain" && <Brain className="w-8 h-8" />}
                    {cap.icon === "ShieldCheck" && <ShieldCheck className="w-8 h-8" />}
                  </div>
                  <h3 className="font-headline text-2xl font-bold mb-6 text-primary">{cap.title}</h3>
                  <p className="text-on-surface-variant font-light leading-relaxed mb-8">{cap.description}</p>
                  <div className="flex items-center gap-2 text-secondary font-headline text-xs tracking-widest uppercase font-bold group-hover:translate-x-2 transition-transform">
                    {cap.linkText} <MoveRight className="w-4 h-4" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Works Section */}
        <section className="relative z-30 py-32 md:py-40 px-8 bg-white min-h-screen flex items-center" id="works">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-24 gap-6">
              <h2 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-primary">Selected Works</h2>
              <a className="font-headline text-xs tracking-[0.3em] uppercase border-b-2 border-secondary/20 pb-2 hover:border-secondary transition-all" href="#">Full Archive</a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              <motion.div 
                whileHover={{ y: -8 }}
                className="md:col-span-8 group cursor-pointer overflow-hidden rounded-[2.5rem] bg-surface-container-low shadow-sm hover:shadow-2xl transition-all duration-700"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img 
                    alt="Project Nexus" 
                    className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-105" 
                    src={projects[0].image}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-12 flex justify-between items-center bg-white border-t border-outline-variant/10">
                  <div>
                    <span className="font-headline text-[10px] tracking-[0.3em] uppercase text-secondary font-bold mb-2 block">{projects[0].number} / {projects[0].category}</span>
                    <h4 className="font-headline text-4xl font-bold text-primary group-hover:text-secondary transition-colors">{projects[0].title}</h4>
                  </div>
                  <div className="w-16 h-16 rounded-full border border-outline-variant/30 flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-all duration-500">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -8 }}
                className="md:col-span-4 group cursor-pointer overflow-hidden rounded-[2.5rem] bg-surface-container-low shadow-sm hover:shadow-2xl transition-all duration-700 flex flex-col"
              >
                <div className="aspect-square overflow-hidden flex-grow">
                  <img 
                    alt="IntelliNode v2" 
                    className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000" 
                    src={projects[1].image}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-10 bg-white border-t border-outline-variant/10">
                  <span className="font-headline text-[10px] tracking-[0.3em] uppercase text-secondary font-bold mb-2 block">{projects[1].number} / {projects[1].category}</span>
                  <h4 className="font-headline text-3xl font-bold text-primary">{projects[1].title}</h4>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="relative z-40 py-32 md:py-40 px-8 bg-background min-h-screen flex items-center" id="experience">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
              <div className="lg:col-span-4">
                <span className="font-headline text-[10px] tracking-[0.4em] uppercase text-secondary font-bold mb-4 block">02 / Journey</span>
                <h2 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-primary leading-none">Professional Evolution</h2>
              </div>
              <div className="lg:col-span-8 space-y-24">
                {experience.map((item, idx) => (
                  <div key={item.id} className="group relative pl-16">
                    <div className={`absolute left-0 top-3 w-2 h-2 rounded-full ring-8 transition-all duration-700 ${item.isCurrent ? 'bg-secondary ring-secondary/5 group-hover:ring-[16px]' : 'bg-outline-variant ring-transparent group-hover:bg-secondary'}`}></div>
                    {idx !== experience.length - 1 && (
                      <div className="absolute left-[3px] top-5 bottom-[-100px] w-px bg-outline-variant/20"></div>
                    )}
                    <span className={`font-headline text-xs tracking-widest uppercase font-bold mb-6 block ${item.isCurrent ? 'text-secondary' : 'text-on-surface-variant/60'}`}>
                      {item.period}
                    </span>
                    <h3 className="font-headline text-4xl font-bold text-primary mb-6 group-hover:text-secondary transition-colors">{item.title}</h3>
                    <p className="text-on-surface-variant text-xl font-light leading-relaxed max-w-2xl">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-50 py-24 bg-surface-container-highest">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
            <div className="flex flex-col gap-6">
              <span className="font-headline font-bold text-primary text-3xl tracking-tighter">JPS</span>
              <p className="text-sm font-light text-on-surface-variant leading-relaxed">Building the intelligent infrastructure of tomorrow.</p>
              <p className="font-headline text-[10px] tracking-[0.3em] uppercase text-on-surface-variant/40 mt-8">© 2024 John Paul Serna</p>
            </div>
            <div className="flex flex-col gap-6">
              <h5 className="font-headline text-[10px] tracking-[0.3em] uppercase text-secondary font-bold">Links</h5>
              <nav className="flex flex-col gap-4 text-sm uppercase tracking-widest">
                <a className="text-on-surface-variant hover:text-secondary transition-colors" href="#works">Works</a>
                <a className="text-on-surface-variant hover:text-secondary transition-colors" href="#experience">Experience</a>
              </nav>
            </div>
            <div className="flex flex-col gap-6">
              <h5 className="font-headline text-[10px] tracking-[0.3em] uppercase text-secondary font-bold">Social</h5>
              <nav className="flex flex-col gap-4 text-sm uppercase tracking-widest">
                <a className="text-on-surface-variant hover:text-secondary transition-colors" href="#">LinkedIn</a>
                <a className="text-on-surface-variant hover:text-secondary transition-colors" href="#">GitHub</a>
              </nav>
            </div>
            <div className="flex flex-col gap-6">
              <h5 className="font-headline text-[10px] tracking-[0.3em] uppercase text-secondary font-bold">Inquiries</h5>
              <a className="text-xl font-headline font-medium text-primary hover:text-secondary transition-colors break-all underline decoration-secondary/20 underline-offset-8" href="mailto:contact@jps.com">contact@jps.com</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Nav */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[110]">
        <div className="glass-nav rounded-full px-8 py-4 flex items-center gap-10 shadow-2xl border border-white/80 group/nav">
          <a className="text-on-surface-variant hover:text-secondary transition-all hover:scale-125" href="#">
            <HomeIcon className="w-5 h-5" />
          </a>
          <a className="text-on-surface-variant hover:text-secondary transition-all hover:scale-125" href="#works">
            <LayoutGrid className="w-5 h-5" />
          </a>
          <a className="text-on-surface-variant hover:text-secondary transition-all hover:scale-125" href="#experience">
            <History className="w-5 h-5" />
          </a>
          <div className="h-5 w-px bg-outline-variant/30"></div>
          <a className="text-on-surface-variant hover:text-secondary transition-all hover:scale-125" href="mailto:contact@jps.com">
            <SendIcon className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
