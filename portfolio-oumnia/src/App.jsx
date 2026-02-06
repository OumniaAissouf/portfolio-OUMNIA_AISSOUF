import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, Mail, Phone, MapPin, Code2, Database, 
  ShieldCheck, GraduationCap, Award, ExternalLink, 
  Terminal, Download, Monitor, Briefcase, CheckCircle2,
  Cpu, Globe, Zap, Box, BarChart3, ChevronRight, Server, Search
} from 'lucide-react';

const cvData = {
  personal: {
    name: "OUMNIA AISSOUF",
    title: "Développeuse Full Stack & Analyste Data",
    location: "Skhirat, Maroc",
    email: "oumniaaissouf07@gmail.com",
    github: "https://github.com/OumniaAissouf",
    summary: "Spécialiste en ingénierie logicielle avec une expertise en Laravel, React et SQL Server. Passionnée par l'optimisation des processus industriels et la cybersécurité."
  },
  projects: [
    { title: "Agrofeed System", repo: "agrofeed-management-system", desc: "Gestion logistique complète: stock, transporteurs et flux de marchandises.", stack: ["Laravel", "SQL Server"], type: "Enterprise", icon: <Box size={20} /> },
    { title: "Digital Chemist", repo: "DigitalChemist", desc: "Analyse énergétique et calcul de stockage chimique via extraction CSV.", stack: ["Python", "React"], type: "Science", icon: <Cpu size={20} /> },
    { title: "Sentinel Cyber", repo: "SENTINEL-CYBER-UNIT", desc: "Monitoring de sécurité active et détection de failles applicatives.", stack: ["Security", "Linux"], type: "Cyber", icon: <ShieldCheck size={20} /> },
    { title: "Sodibet B2B", repo: "sodibet-ecommerce-platform", desc: "Digitalisation du catalogue de produits préfabriqués et vente en ligne.", stack: ["PHP", "MySQL"], type: "Business", icon: <Globe size={20} /> },
    { title: "Facturation Pro", repo: "SYSTEME-FACTURATION-CABFISCO", desc: "Système ERP automatisé pour facturation et archivage numérique.", stack: ["React", "API"], type: "Finance", icon: <BarChart3 size={20} /> },
    { title: "TechTrack Logic", repo: "TechTrack_ProStockLogic", desc: "Suivi de stock et optimisation logistique en temps réel.", stack: ["Laravel", "Agile"], type: "Logistics", icon: <Zap size={20} /> }
  ],
  experience: [
    {
      role: "Développeuse Web Full Stack",
      company: "CR&SG, Casablanca",
      period: "Sept 2024 - Févr 2025",
      tasks: [
        "Mise à jour et optimisation des performances des sites web.",
        "Maintenance corrective et évolutive des architectures Laravel.",
        "Test et validation des nouvelles fonctionnalités métier.",
        "Collaboration technique et partage de compétences avec l'équipe."
      ]
    },
    {
      role: "Assistant Administratif & Data",
      company: "Gestalog Maroc / Complexe Mohammed VI",
      period: "Juin 2025 - Oct 2025",
      tasks: [
        "Rédaction et automatisation des contrats et avenants.",
        "Gestion des bases de données clients et suivi des litiges.",
        "Analyse de données et reporting sur MS Office (Excel/Word).",
        "Suivi logistique des commandes et livraisons fournisseurs."
      ]
    },
    {
      role: "Développeuse Web (Projet PFE)",
      company: "Sodibet, Temara",
      period: "Stage Technique",
      tasks: [
        "Conception de la base de données (UML / Merise).",
        "Développement de l'interface client et administration.",
        "Résolution des bugs de compatibilité et support technique."
      ]
    }
  ],
  skills: {
    frontend: ["React.js", "JavaScript ES6", "Tailwind CSS", "Bootstrap", "HTML/CSS"],
    backend: ["Laravel (PHP)", "Python", "Node.js (Basics)", "REST APIs"],
    database: ["SQL Server", "MySQL", "MongoDB", "SQLite"],
    Tools: ["UML / Merise", "Agile / Scrum", "Git / GitHub", "Docker"]
  }
};

// --- Animations Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

function App() {
  const [activeTab, setActiveTab] = useState('frontend');

  return (
    <div className="bg-[#fcfcfd] min-h-screen text-slate-800 font-sans selection:bg-[#004a99] selection:text-white overflow-x-hidden">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-slate-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ x: -20, opacity: 0 }} 
            animate={{ x: 0, opacity: 1 }}
            className="font-black text-xl tracking-tighter text-slate-900 uppercase italic cursor-pointer group"
          >
            OA<span className="text-[#004a99] group-hover:animate-ping inline-block ml-0.5">.</span>
          </motion.div>
          <div className="flex items-center gap-4 md:gap-8">
            <div className="hidden md:flex gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
              {['projects', 'experience', 'skills'].map((link) => (
                <motion.a 
                  key={link}
                  href={`#${link}`} 
                  whileHover={{ scale: 1.1, color: '#004a99' }}
                  className="transition-colors"
                >
                  {link}
                </motion.a>
              ))}
            </div>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/CV_OUMNIA_AISSOUF.pdf" 
              download 
              className="bg-[#004a99] text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-blue-100"
            >
              <Download size={14} /> Resume
            </motion.a>
          </div>
        </div>
      </nav>

      {/* --- HERO --- */}
      <header className="pt-48 pb-24 px-6 relative">
        {/* Animated Background Decoration */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-[10%] w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -z-10" 
        />
        
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-blue-50 text-[#004a99] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}><Terminal size={12}/></motion.div>
              Engineering Portfolio
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6">
              OUMNIA <br /> 
              <motion.span 
                initial={{ backgroundPosition: "0% 50%" }}
                animate={{ backgroundPosition: "100% 50%" }}
                transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-[#004a99] via-blue-400 to-[#004a99] bg-[length:200%_auto]"
              >
                AISSOUF
              </motion.span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg text-slate-500 font-medium max-w-lg leading-relaxed mb-10 italic border-l-4 border-[#004a99]/20 pl-6">
              "{cvData.personal.summary}"
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <motion.a 
                whileHover={{ scale: 1.05, backgroundColor: "#004a99" }}
                href={cvData.personal.github} 
                target="_blank" 
                className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all"
              >
                GitHub Profile
              </motion.a>
              <div className="flex flex-col justify-center">
                <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Base</span>
                <span className="font-bold text-sm flex items-center gap-1"><MapPin size={14} className="text-[#004a99]"/> {cvData.personal.location}</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8 }}
            className="hidden md:block relative"
          >
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200 overflow-hidden group">
               <motion.div 
                 animate={{ y: [0, -10, 0] }}
                 transition={{ duration: 4, repeat: Infinity }}
                 className="space-y-4"
               >
                 <div className="flex gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400 animate-pulse"/>
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse delay-75"/>
                 </div>
                 <div className="h-2 bg-slate-50 rounded-full w-3/4" />
                 <div className="h-2 bg-slate-50 rounded-full w-1/2" />
                 <div className="py-12 bg-slate-50 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-slate-200 group-hover:border-[#004a99]/30 transition-colors">
                    <Monitor size={40} className="text-slate-200 mb-2 group-hover:text-[#004a99]/20 transition-colors"/>
                    <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Full Stack Environment</span>
                 </div>
               </motion.div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* --- PROJECTS --- */}
      <section id="projects" className="py-24 px-6 bg-white border-y border-slate-50">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-black uppercase italic tracking-tighter mb-16"
          >
            Selected Projects<span className="text-[#004a99] animate-pulse">.</span>
          </motion.h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {cvData.projects.map((p, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -12 }} 
                className="bg-slate-50/50 p-10 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all flex flex-col group"
              >
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  className="text-[#004a99] mb-8 w-fit p-4 bg-white rounded-2xl shadow-sm"
                >
                  {p.icon}
                </motion.div>
                <h3 className="text-2xl font-black mb-4 group-hover:text-[#004a99] transition-colors">{p.title}</h3>
                <p className="text-slate-500 text-sm font-medium mb-8 leading-relaxed italic h-12 overflow-hidden">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-10">
                  {p.stack.map(s => (
                    <span key={s} className="bg-white px-3 py-1 rounded-lg text-[10px] font-black uppercase border border-slate-200 text-slate-400 group-hover:border-[#004a99]/20 transition-colors">
                      {s}
                    </span>
                  ))}
                </div>
                <motion.a 
                  whileHover={{ x: 5 }}
                  href={`${cvData.personal.github}/${p.repo}`} 
                  target="_blank" 
                  className="mt-auto flex items-center justify-center gap-2 py-4 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase hover:bg-[#004a99] transition-all"
                >
                  Repository <ExternalLink size={14}/>
                </motion.a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- EXPERIENCE --- */}
      <section id="experience" className="py-24 px-6 bg-slate-900 text-white relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-black uppercase italic tracking-tighter mb-20"
          >
            Work Experience<span className="text-[#004a99]">_</span>
          </motion.h2>
          
          <div className="space-y-16">
            {cvData.experience.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-10 border-l-2 border-[#004a99]/30"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  className="absolute -left-[9px] top-0 w-4 h-4 bg-[#004a99] rounded-full shadow-[0_0_15px_#004a99]" 
                />
                
                <div className="mb-8">
                  <span className="text-[#004a99] font-black uppercase tracking-widest text-xs italic">{exp.period}</span>
                  <h3 className="text-3xl font-black mt-2 group cursor-default">
                    {exp.role} 
                    <span className="block text-slate-400 font-bold text-lg italic mt-1">{exp.company}</span>
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {exp.tasks.map((task, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
                      className="bg-white/5 p-5 rounded-2xl border border-white/5 flex gap-4 transition-all"
                    >
                      <CheckCircle2 size={18} className="text-[#004a99] shrink-0" />
                      <p className="text-sm text-slate-300 font-medium italic">{task}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SKILLS & CERT --- */}
      <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-12">Core Stack</h2>
            <div className="flex flex-wrap gap-2 mb-10">
              {Object.keys(cvData.skills).map(k => (
                <motion.button 
                  key={k} 
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(k)} 
                  className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === k ? 'bg-slate-900 text-white shadow-xl' : 'bg-slate-100 text-slate-400'}`}
                >
                  {k}
                </motion.button>
              ))}
            </div>
            
            <motion.div 
              layout
              className="grid grid-cols-2 gap-3"
            >
              <AnimatePresence mode="wait">
                {cvData.skills[activeTab].map(s => (
                  <motion.div 
                    key={s} 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ y: -5, borderColor: "#004a99" }}
                    className="bg-white p-5 rounded-2xl border border-slate-100 text-center font-black text-sm shadow-sm cursor-default"
                  >
                    {s}
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, rotateY: 20 }}
            whileInView={{ opacity: 1, rotateY: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-12">Certification</h2>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-[#004a99] to-blue-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group"
            >
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                 className="absolute -right-10 -bottom-10 opacity-10"
               >
                 <Award size={180} />
               </motion.div>
               
               <div className="relative z-10">
                 <ShieldCheck className="text-blue-300 mb-4 animate-bounce" size={32}/>
                 <h4 className="text-2xl font-black mb-2 uppercase tracking-tight">Microsoft Excel</h4>
                 <p className="text-blue-100 font-bold text-sm tracking-widest uppercase mb-6">Advanced Office Specialist</p>
                 <p className="text-xs text-blue-100/60 leading-relaxed italic border-l border-blue-400/30 pl-4">
                   Maîtrise complète de l'analyse de données, des macros et de l'automatisation business.
                 </p>
               </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-20 px-6 bg-slate-50 border-t border-slate-100 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <motion.div whileHover={{ scale: 1.1 }}>
            <span className="font-black text-2xl tracking-tighter text-[#004a99]">OA<span className="text-slate-300">.</span></span>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300 mt-2 italic">© 2026 OUMNIA AISSOUF</p>
          </motion.div>
          
          <div className="flex gap-8">
            <motion.a whileHover={{ y: -3 }} href={`mailto:${cvData.personal.email}`} className="flex items-center gap-2 font-black text-xs uppercase tracking-widest text-slate-900 border-b-2 border-[#004a99] pb-1 hover:text-[#004a99] transition-colors"><Mail size={14}/> Contact</motion.a>
            <motion.a whileHover={{ y: -3 }} href={cvData.personal.github} className="flex items-center gap-2 font-black text-xs uppercase tracking-widest text-slate-400 hover:text-[#004a99] transition-all"><Github size={14}/> Github</motion.a>
          </div>
          
          <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-100 shadow-sm">
            <MapPin size={14} className="text-[#004a99]"/> Skhirat, Morocco
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;