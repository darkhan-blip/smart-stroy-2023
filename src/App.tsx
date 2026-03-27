import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useSpring, useInView } from 'motion/react';
import { 
  Building2, 
  Truck, 
  CheckCircle2, 
  Phone, 
  Instagram, 
  Mail, 
  MapPin, 
  ChevronRight, 
  Menu, 
  X,
  Award,
  Users,
  HardHat,
  ArrowUpRight
} from 'lucide-react';

// --- Types ---
interface Project {
  id: number;
  title: string;
  address: string;
  area: string;
  status: string;
  type: string;
  image: string;
}

// --- Data ---
const COMPLETED_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'МЖК "Мой Мирный Дом"',
    address: 'г. Астана, район "Сарыарка", пересечение улиц №148 и С189',
    area: '38 500 м²',
    status: '100%',
    type: 'Строительно-монтажные работы по фасаду',
    image: 'https://picsum.photos/seed/building1/800/600'
  },
  {
    id: 2,
    title: 'МЖД "SAFAR-1"',
    address: 'г. Астана, район Алматы, ул. А83 уч. 11',
    area: '3 521 м²',
    status: '100%',
    type: 'Поставка материалов и СМР',
    image: 'https://picsum.photos/seed/building2/800/600'
  },
  {
    id: 3,
    title: 'МЖК "ABADAN"',
    address: 'г. Астана, район Есиль, ул. Ш. Айтматова',
    area: '10 400 м²',
    status: '100%',
    type: 'Поставка материалов и СМР',
    image: 'https://picsum.photos/seed/building3/800/600'
  },
  {
    id: 4,
    title: 'МЖК "AMANAT"',
    address: 'г. Астана, район Алматы, пересечение А. Байтурсынулы и А78',
    area: '14 000 м²',
    status: '100%',
    type: 'Поставка материалов и СМР',
    image: 'https://picsum.photos/seed/building4/800/600'
  }
];

const ONGOING_PROJECTS: Project[] = [
  {
    id: 5,
    title: 'МЖД "Malaisary - 2 очередь"',
    address: 'г. Павлодар, ул. Генерала Дюсенова, 304',
    area: '3 600 м²',
    status: '70%',
    type: 'Поставка материалов и СМР',
    image: 'https://picsum.photos/seed/building5/800/600'
  },
  {
    id: 6,
    title: 'Социальный объект',
    address: 'г. Астана, район Алматы, ул. Шалкөде, №5',
    area: '3 726 м²',
    status: '50%',
    type: 'Строительно-монтажные работы',
    image: 'https://picsum.photos/seed/building6/800/600'
  }
];

const PARTNERS = [
  "ТОО 'Alucon'",
  "ТОО 'SunProject KZ'",
  "ТОО 'ТД Qaz Fiber cement'",
  "ТОО 'Алтем Трейд'",
  "ИП 'Галерея крепежа'"
];

// --- Helper Components ---

const Reveal = ({ children, width = "fit-content" }: { children: React.ReactNode, width?: "fit-content" | "100%" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref} style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        {children}
      </motion.div>
      <motion.div
        variants={{
          hidden: { left: 0 },
          visible: { left: "100%" },
        }}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: 0.5, ease: "easeIn" }}
        style={{
          position: "absolute",
          top: 4,
          bottom: 4,
          left: 0,
          right: 0,
          background: "var(--color-orange-500)",
          zIndex: 20,
        }}
      />
    </div>
  );
};

const FloatingElement = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => {
  return (
    <motion.div
      animate={{
        y: [0, -20, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'О нас', href: '#about' },
    { name: 'Услуги', href: '#services' },
    { name: 'Проекты', href: '#projects' },
    { name: 'Партнеры', href: '#partners' },
    { name: 'Контакты', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-2xl py-3 shadow-2xl shadow-slate-900/5' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center rounded-lg md:rounded-xl shadow-lg shadow-blue-500/20">
            <Building2 className="text-white w-5 h-5 md:w-6 md:h-6" />
          </div>
          <span className={`text-lg md:text-xl font-black tracking-tighter ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            SMART<span className="text-orange-500">STROY</span>
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.a 
              key={link.name} 
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`text-xs font-bold uppercase tracking-widest transition-all hover:text-orange-500 relative group ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all group-hover:w-full" />
            </motion.a>
          ))}
          <motion.a 
            href="#contact" 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-orange-500/20 hover:-translate-y-0.5 active:translate-y-0"
          >
            Связаться
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 rounded-xl bg-white/10 backdrop-blur-lg border border-white/20" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className={isScrolled ? 'text-slate-900' : 'text-white'} /> : <Menu className={isScrolled ? 'text-slate-900' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-2xl shadow-2xl overflow-hidden md:hidden border-t border-slate-100"
          >
            <div className="py-8 px-6 flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-black text-slate-900 flex items-center justify-between group"
                >
                  {link.name}
                  <ChevronRight className="w-6 h-6 text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              ))}
              <motion.a 
                href="#contact"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-orange-500 text-white text-center py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-orange-500/20"
              >
                Связаться с нами
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const yBgRaw = useTransform(scrollY, [0, 1000], [0, 400]);
  const yTextRaw = useTransform(scrollY, [0, 500], [0, -100]);
  
  const yBg = useSpring(yBgRaw, { stiffness: 100, damping: 30 });
  const yText = useSpring(yTextRaw, { stiffness: 100, damping: 30 });
  
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-slate-950">
      <motion.div 
        style={{ y: yBg, scale }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/80 to-slate-950 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070" 
          alt="Modern skyscraper" 
          className="w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-32 pb-20">
        <motion.div
          style={{ y: yText, opacity }}
          className="max-w-3xl"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-2xl mb-8"
          >
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
            </span>
            <span className="text-white text-[10px] font-black uppercase tracking-[0.3em]">Лицензия №23028052</span>
          </motion.div>

          <Reveal width="100%">
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white leading-[0.9] mb-8 tracking-tighter">
              МЫ СТРОИМ <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600">БУДУЩЕЕ</span>
            </h1>
          </Reveal>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-lg md:text-xl text-slate-400 mb-12 leading-relaxed max-w-xl font-medium"
          >
            Профессиональные фасадные решения для объектов любого масштаба. Инновации, качество и надежность в каждой детали.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <a href="#projects" className="group relative bg-white text-slate-950 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs overflow-hidden transition-all hover:shadow-2xl hover:shadow-white/10 text-center">
              <span className="relative z-10 flex items-center justify-center gap-3">
                Наши работы <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-orange-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a href="#contact" className="border-2 border-white/10 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs hover:bg-white/5 transition-all backdrop-blur-sm text-center">
              Обсудить проект
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Parallax Floating Elements */}
      <FloatingElement className="absolute top-1/4 right-10 z-10 hidden lg:block" delay={0}>
        <div className="w-32 h-32 border border-white/5 rounded-full backdrop-blur-3xl" />
      </FloatingElement>
      <FloatingElement className="absolute bottom-1/4 left-20 z-10 hidden lg:block" delay={2}>
        <div className="w-20 h-20 bg-orange-500/10 rounded-3xl rotate-12 backdrop-blur-2xl border border-orange-500/20" />
      </FloatingElement>

      <div className="absolute bottom-12 left-6 z-20 flex flex-col gap-4">
        {[1, 2, 3].map((i) => (
          <motion.div 
            key={i}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 1.2 + i * 0.1 }}
            className="w-1 h-8 bg-white/20 origin-top"
          />
        ))}
      </div>
    </section>
  );
};

const Services = () => {
  // ... (services data remains the same)
  const services = [
    {
      title: 'Поставка материалов',
      desc: 'Прямые поставки высококачественных фасадных систем и комплектующих от ведущих производителей.',
      icon: Truck,
      color: 'bg-blue-600'
    },
    {
      title: 'Монтажные работы',
      desc: 'Профессиональное ведение строительно-монтажных работ любой сложности с соблюдением всех норм.',
      icon: HardHat,
      color: 'bg-orange-600'
    },
    {
      title: 'Полный цикл',
      desc: 'Комплексные решения по фасадам: от проектирования и подбора материалов до финальной сдачи объекта.',
      icon: CheckCircle2,
      color: 'bg-slate-900'
    }
  ];

  const { scrollYProgress } = useScroll();
  const xTextRaw = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const xText = useSpring(xTextRaw, { stiffness: 100, damping: 30 });

  return (
    <section id="services" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <motion.div 
        style={{ x: xText }}
        className="absolute top-0 left-0 text-[10rem] md:text-[20rem] font-black text-slate-50 whitespace-nowrap select-none pointer-events-none z-0 opacity-50 md:opacity-100"
      >
        SERVICES SERVICES SERVICES
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <Reveal>
            <h2 className="text-[10px] md:text-sm font-black text-orange-500 uppercase tracking-[0.4em] mb-6">Что мы делаем</h2>
          </Reveal>
          <Reveal width="100%">
            <h3 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tighter">Наши профессиональные услуги</h3>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {services.map((s, i) => (
            <motion.div 
              key={s.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-orange-500/30 hover:shadow-3xl hover:shadow-orange-500/10 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-orange-500/5 rounded-full group-hover:scale-150 transition-transform duration-700" />
              
              <div className={`w-16 h-16 ${s.color} rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-slate-900/20 group-hover:rotate-6 transition-transform`}>
                <s.icon className="text-white w-8 h-8" />
              </div>
              <h4 className="text-2xl font-black text-slate-950 mb-6 tracking-tight">{s.title}</h4>
              <p className="text-slate-500 leading-relaxed font-medium mb-8">
                {s.desc}
              </p>
              <div className="w-12 h-1 bg-slate-200 group-hover:w-full group-hover:bg-orange-500 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const [activeTab, setActiveTab] = useState<'completed' | 'ongoing'>('completed');
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yRaw = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y = useSpring(yRaw, { stiffness: 100, damping: 30 });

  return (
    <section id="projects" ref={containerRef} className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-8">
          <div>
            <Reveal>
              <h2 className="text-[10px] md:text-sm font-black text-orange-500 uppercase tracking-[0.4em] mb-6">Портфолио</h2>
            </Reveal>
            <Reveal width="100%">
              <h3 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tighter">Наши объекты</h3>
            </Reveal>
          </div>
          <div className="flex bg-white p-1 rounded-xl md:rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-200 w-full md:w-auto">
            <button 
              onClick={() => setActiveTab('completed')}
              className={`flex-1 md:flex-none px-4 md:px-8 py-3 rounded-lg md:rounded-xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'completed' ? 'bg-slate-950 text-white shadow-2xl' : 'text-slate-400 hover:text-slate-950'}`}
            >
              Завершенные
            </button>
            <button 
              onClick={() => setActiveTab('ongoing')}
              className={`flex-1 md:flex-none px-4 md:px-8 py-3 rounded-lg md:rounded-xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'ongoing' ? 'bg-slate-950 text-white shadow-2xl' : 'text-slate-400 hover:text-slate-950'}`}
            >
              В работе
            </button>
          </div>
        </div>

        <motion.div style={{ y }} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <AnimatePresence mode="wait">
            {(activeTab === 'completed' ? COMPLETED_PROJECTS : ONGOING_PROJECTS).map((p, i) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-900/5 hover:shadow-orange-500/10 transition-all group border border-slate-100"
              >
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={p.image} 
                    alt={p.title} 
                    className="w-full h-full object-cover group-hover:scale-110 group-hover:grayscale-[0.5] transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-xl px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-950 shadow-2xl">
                    {p.status}
                  </div>
                </div>
                <div className="p-10">
                  <div className="flex justify-between items-start mb-6">
                    <h4 className="text-3xl font-black text-slate-950 leading-tight tracking-tight group-hover:text-orange-500 transition-colors">{p.title}</h4>
                    <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-500 transition-all">
                      <ArrowUpRight className="w-6 h-6 text-slate-400 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-4 text-slate-500 font-medium">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-orange-500" />
                      </div>
                      <span className="text-sm">{p.address}</span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-500 font-medium">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                        <Award className="w-4 h-4 text-orange-500" />
                      </div>
                      <span className="text-sm">{p.type} — <span className="text-slate-950 font-black">{p.area}</span></span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const Partners = () => {
  return (
    <section id="partners" className="py-20 md:py-32 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <Reveal>
            <h2 className="text-[10px] md:text-sm font-black text-orange-500 uppercase tracking-[0.4em] mb-6">Нам доверяют</h2>
          </Reveal>
          <Reveal width="100%">
            <h3 className="text-4xl md:text-5xl font-black text-slate-950 tracking-tighter">Наши партнеры</h3>
          </Reveal>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-24">
          {PARTNERS.map((partner, i) => (
            <motion.div 
              key={partner}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center justify-center p-2 md:p-4 grayscale hover:grayscale-0 transition-all opacity-40 hover:opacity-100 hover:scale-110 duration-500 cursor-pointer"
            >
              <span className="text-xl md:text-2xl font-black text-slate-300 group-hover:text-slate-950 transition-colors tracking-tighter">
                {partner}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-slate-950 text-white relative overflow-hidden">
      {/* Decorative Parallax Background Elements */}
      <FloatingElement className="absolute top-20 right-20 opacity-10 hidden md:block" delay={0}>
        <div className="w-96 h-96 border-2 border-white rounded-full" />
      </FloatingElement>
      <FloatingElement className="absolute -bottom-20 -left-20 opacity-10 hidden md:block" delay={3}>
        <div className="w-64 h-64 bg-orange-500 rounded-full blur-3xl" />
      </FloatingElement>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24">
          <div>
            <Reveal>
              <h2 className="text-[10px] md:text-sm font-black text-orange-500 uppercase tracking-[0.4em] mb-6">Контакты</h2>
            </Reveal>
            <Reveal width="100%">
              <h3 className="text-4xl md:text-7xl font-black mb-8 md:mb-12 tracking-tighter leading-[0.9]">Давайте обсудим <br />ваш проект</h3>
            </Reveal>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-slate-400 text-lg md:text-xl mb-12 md:text-16 leading-relaxed font-medium"
            >
              Мы всегда открыты для новых вызовов. Оставьте заявку или свяжитесь с нами удобным способом.
            </motion.p>

            <div className="space-y-8 md:space-y-10">
              {[
                { icon: Phone, label: 'Телефон', value: '+7 (701) 056 77 00', href: 'tel:+77010567700' },
                { icon: Mail, label: 'Email', value: 'smartstroy2023@mail.ru', href: 'mailto:smartstroy2023@mail.ru' },
                { icon: Instagram, label: 'Instagram', value: '@smartstroy2023', href: 'https://instagram.com/smartstroy2023' },
                { icon: MapPin, label: 'Адрес', value: 'г. Астана, район Нура, шоссе Коргалжын, д.19Т, офис 205', href: null },
              ].map((item, i) => (
                <motion.div 
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="flex items-center gap-6 md:gap-8 group"
                >
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-white/5 border border-white/10 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-500 transition-all duration-500 group-hover:rotate-6 shrink-0">
                    <item.icon className="w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  <div>
                    <p className="text-[8px] md:text-[10px] text-slate-500 uppercase font-black tracking-[0.3em] mb-1 md:mb-2">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-lg md:text-2xl font-black hover:text-orange-500 transition-colors tracking-tight">{item.value}</a>
                    ) : (
                      <p className="text-sm md:text-xl font-bold tracking-tight max-w-xs">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 text-slate-950 shadow-3xl relative"
          >
            <div className="absolute top-0 right-10 w-16 md:w-20 h-2 bg-orange-500 rounded-b-full" />
            <h4 className="text-2xl md:text-3xl font-black mb-8 md:mb-10 tracking-tight">Оставить заявку</h4>
            <form className="space-y-6 md:space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ваше имя</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-xl md:rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all font-bold" placeholder="Иван Иванов" />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Телефон</label>
                  <input type="tel" className="w-full bg-slate-50 border border-slate-100 rounded-xl md:rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all font-bold" placeholder="+7 (___) ___ __ __" />
                </div>
              </div>
              <div className="space-y-2 md:space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Сообщение</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-100 rounded-xl md:rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all font-bold" placeholder="Опишите ваш проект..."></textarea>
              </div>
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-black py-4 md:py-5 rounded-xl md:rounded-2xl shadow-2xl shadow-orange-500/30 transition-all active:scale-[0.98] uppercase tracking-widest text-[10px] md:text-xs">
                Отправить запрос
              </button>
              <p className="text-[8px] md:text-[10px] text-slate-400 text-center font-bold uppercase tracking-widest">
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 py-20 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <Building2 className="text-white w-5 h-5" />
              </div>
              <span className="text-white text-2xl font-black tracking-tighter">
                SMART<span className="text-orange-500">STROY</span> 2023
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">Профессиональные фасадные решения с 2023 года.</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex gap-8">
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-all hover:scale-125"><Instagram className="w-6 h-6" /></a>
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-all hover:scale-125"><Mail className="w-6 h-6" /></a>
            </div>
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest">
              © {new Date().getFullYear()} ТОО «Smart Stroy 2023». Все права защищены.
            </p>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-8">
          <a href="#" className="text-[10px] font-black text-slate-700 uppercase tracking-widest hover:text-slate-400 transition-colors">Политика конфиденциальности</a>
          <a href="#" className="text-[10px] font-black text-slate-700 uppercase tracking-widest hover:text-slate-400 transition-colors">Лицензия</a>
          <a href="#" className="text-[10px] font-black text-slate-700 uppercase tracking-widest hover:text-slate-400 transition-colors">Карта сайта</a>
        </div>
      </div>
    </footer>
  );
};

const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yRaw = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const rotateRaw = useTransform(scrollYProgress, [0, 1], [0, 10]);
  
  const y = useSpring(yRaw, { stiffness: 100, damping: 30 });
  const rotate = useSpring(rotateRaw, { stiffness: 100, damping: 30 });

  return (
    <section id="about" ref={containerRef} className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="relative">
            <motion.div 
              style={{ y, rotate }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-3xl relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2062" 
                alt="Modern architecture" 
                className="w-full h-[400px] md:h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 md:-bottom-12 md:-right-12 bg-orange-500 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-3xl z-20"
            >
              <p className="text-4xl md:text-6xl font-black text-white mb-2 tracking-tighter">100%</p>
              <p className="text-white/90 text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">Качество работ</p>
            </motion.div>

            {/* Decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl hidden md:block" />
          </div>

          <div>
            <Reveal>
              <h2 className="text-[10px] md:text-sm font-black text-orange-500 uppercase tracking-[0.4em] mb-6">О компании</h2>
            </Reveal>
            <Reveal width="100%">
              <h3 className="text-4xl md:text-7xl font-black text-slate-950 mb-8 md:mb-10 tracking-tighter leading-[0.9]">
                Лидеры в области <br />фасадного остекления
              </h3>
            </Reveal>
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-slate-500 text-lg md:text-xl mb-10 md:mb-12 leading-relaxed font-medium"
            >
              ТОО «Smart Stroy 2023» — это команда экспертов, специализирующаяся на создании уникальных фасадов. Мы объединяем передовые технологии и многолетний опыт для реализации самых смелых архитектурных идей.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mb-12">
              {[
                { icon: Award, label: 'Лицензия', value: '№23028052' },
                { icon: Users, label: 'Эксперты', value: '10+ лет опыта' },
              ].map((item, i) => (
                <motion.div 
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-900/5 group hover:border-orange-500/30 transition-all"
                >
                  <item.icon className="w-8 h-8 text-orange-500 mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">{item.label}</p>
                  <p className="text-lg md:text-xl font-black text-slate-950 tracking-tight">{item.value}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <a href="#contact" className="inline-flex items-center gap-4 text-slate-950 font-black uppercase tracking-widest text-[10px] md:text-xs group">
                Узнать больше о нас
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-950 flex items-center justify-center group-hover:bg-orange-500 transition-all">
                  <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Force recalculation of scroll positions after initial render
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-orange-500 selection:text-white">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-orange-500 origin-left z-[60]"
        style={{ scaleX }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
