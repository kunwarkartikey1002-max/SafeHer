import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldAlert, Zap, MapPin, Users, PhoneCall, ChevronRight, Activity, ShieldCheck, Lock, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import GlassCard from '../components/common/GlassCard';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const LandingPage = () => {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-slate-900 dark:text-slate-100 font-sans overflow-hidden selection:bg-primary/30">
      
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 dark:bg-primary/10 blur-[120px] animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/20 dark:bg-secondary/10 blur-[150px] animate-pulse" style={{ animationDuration: '10s' }}></div>
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-success/20 dark:bg-success/10 blur-[100px] animate-pulse" style={{ animationDuration: '12s' }}></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-xl text-white shadow-lg shadow-primary/30">
            <ShieldAlert size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tight">Safe<span className="text-primary">Her</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-primary transition-colors">How it works</a>
          <a href="#impact" className="hover:text-primary transition-colors">Impact</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-medium hidden sm:block hover:text-primary transition-colors">Log in</Link>
          <Link to="/dashboard">
            <Button variant="primary" className="shadow-primary/40">
              Get Started <ChevronRight size={16} className="ml-1" />
            </Button>
          </Link>
        </div>
      </nav>

      <main className="relative z-10">
        
        {/* 1. Hero Section */}
        <motion.section 
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto mt-[-80px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 text-primary font-medium text-sm mb-8"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            Live SOS Network Active
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-tight mb-6"
          >
            Empowering Women with <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Instant Safety.
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mb-10 leading-relaxed"
          >
            The futuristic emergency alert system. Real-time location tracking, instant police dispatch, and a trusted circle of contacts—all at the press of a button.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link to="/dashboard">
              <Button size="lg" className="w-full sm:w-auto text-lg px-10">
                Join the Network
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-10 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
              View Demo
            </Button>
          </motion.div>
        </motion.section>

        {/* 2. Features Section */}
        <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="md:col-span-3 text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Next-Generation Protection</h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">Engineered for absolute reliability when every second counts.</p>
            </div>

            {[
              { icon: Zap, title: "1-Tap SOS", desc: "Instantly alert your trusted circle and nearby authorities simultaneously." },
              { icon: MapPin, title: "Live Tracking", desc: "High-precision GeoJSON routing to track your location accurately in real-time." },
              { icon: ShieldCheck, title: "Police Dispatch", desc: "Direct integration with the nearest active police stations via smart algorithms." },
              { icon: Lock, title: "Bank-Grade Security", desc: "Your data and location history are heavily encrypted and strictly private." },
              { icon: Users, title: "Guardian Circle", desc: "Set up priority emergency contacts who get bypass-DND alerts." },
              { icon: Activity, title: "Incident Reports", desc: "Anonymously log unsafe zones to protect the community." }
            ].map((feature, idx) => (
              <motion.div key={idx} variants={fadeInUp}>
                <GlassCard hoverEffect className="h-full flex flex-col justify-center border-slate-200/50 dark:border-slate-700/50">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary mb-6">
                    <feature.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* 3. Emergency Workflow */}
        <section id="how-it-works" className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-slate-900 dark:bg-black/40"></div>
          <div className="relative z-10 px-6 max-w-7xl mx-auto">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">When Seconds Matter</h2>
              <p className="text-slate-300 max-w-2xl mx-auto text-lg">A fully automated workflow designed to eliminate panic and assure immediate response.</p>
            </motion.div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
              {[
                { step: "01", title: "Trigger", desc: "Press the SOS button or use the voice command." },
                { step: "02", title: "Locate", desc: "System locks onto your precise GPS coordinates." },
                { step: "03", title: "Dispatch", desc: "Alerts blast to contacts & nearest authorities." }
              ].map((item, idx) => (
                <React.Fragment key={idx}>
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 }}
                    className="relative text-center w-full max-w-xs"
                  >
                    <div className="w-24 h-24 mx-auto rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-3xl font-bold text-white mb-6 relative">
                      {item.step}
                      {idx === 0 && <div className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-50"></div>}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-slate-400">{item.desc}</p>
                  </motion.div>
                  {idx < 2 && <div className="hidden md:block w-16 h-[2px] bg-gradient-to-r from-primary to-transparent opacity-50"></div>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* 4 & 5. Testimonials & Stats combined */}
        <section id="impact" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-bold mb-6">Built for impact. <br/>Proven by numbers.</motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-slate-600 dark:text-slate-400 mb-10">
                SafeHer isn't just an app; it's a movement towards a safer society. Our network is constantly monitoring, ready to act.
              </motion.p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { num: "2M+", label: "Active Users" },
                  { num: "< 3m", label: "Avg Response Time" },
                  { num: "15k+", label: "Incidents Prevented" },
                  { num: "99.9%", label: "Uptime Reliability" }
                ].map((stat, idx) => (
                  <motion.div key={idx} variants={fadeInUp}>
                    <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary mb-2">
                      {stat.num}
                    </div>
                    <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Floating Testimonial Cards */}
              <GlassCard className="mb-6 relative z-10 transform -rotate-2 hover:rotate-0 transition-transform">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg font-medium italic mb-6">"I used to feel anxious walking home after late shifts. SafeHer's live tracking and instant SOS gives me total peace of mind."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-primary p-[2px]">
                     <div className="w-full h-full rounded-full bg-slate-900 border-2 border-slate-900 overflow-hidden"><img src="https://ui-avatars.com/api/?name=Sarah+J" alt="Sarah" /></div>
                  </div>
                  <div>
                    <h4 className="font-bold">Sarah Jenkins</h4>
                    <p className="text-xs text-slate-500">Nurse</p>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="relative z-0 transform translate-x-8 translate-y-[-20px] rotate-3 hover:rotate-0 transition-transform opacity-90 backdrop-blur-xl bg-primary/5 dark:bg-primary/10">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg font-medium italic mb-6">"The police dispatch feature is game-changing. Knowing authorities are automatically routed to my exact location is incredible."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-secondary p-[2px]">
                     <div className="w-full h-full rounded-full bg-slate-900 border-2 border-slate-900 overflow-hidden"><img src="https://ui-avatars.com/api/?name=Elena+M" alt="Elena" /></div>
                  </div>
                  <div>
                    <h4 className="font-bold">Elena Rodriguez</h4>
                    <p className="text-xs text-slate-500">University Student</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

          </div>
        </section>

        {/* 6. CTA Section */}
        <section className="py-24 px-6 relative">
          <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-90"></div>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
            <div className="relative z-10 py-20 px-8 md:px-16 text-center">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Take control of your safety.</h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">Join thousands of women who navigate the world fearlessly with SafeHer.</p>
              <Link to="/dashboard">
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 shadow-2xl px-12 text-lg">
                  Create Free Account
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </main>

      {/* 7. Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-12 px-6 relative z-10 bg-white/50 dark:bg-black/20 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <ShieldAlert className="text-primary" size={24} />
              <span className="text-2xl font-bold tracking-tight">Safe<span className="text-primary">Her</span></span>
            </div>
            <p className="text-slate-500 max-w-sm">
              Empowering women through advanced technology. We build tools that make the world a safer place.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">How it works</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto text-center text-slate-500 text-sm border-t border-slate-200 dark:border-slate-800 pt-8">
          © {new Date().getFullYear()} SafeHer Technologies. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
