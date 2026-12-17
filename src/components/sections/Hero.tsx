import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { SiGithub, SiWhatsapp, SiFacebook } from 'react-icons/si';
import { Linkedin, Download, ArrowRight } from 'lucide-react';
import { profileData } from '@/data/portfolio';
import { useLang } from '@/lib/i18n';
import photo from '@/assets/images/hero-portrait-nobg.png';

export function Hero() {
  const { t } = useLang();

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0 bg-background">
        <div className="absolute top-1/4 left-1/3 w-[32rem] h-[32rem] bg-primary/10 dark:bg-primary/15 rounded-full blur-[140px] mix-blend-multiply dark:mix-blend-screen opacity-50 dark:opacity-100" />
        <div className="absolute bottom-1/4 right-1/4 w-[28rem] h-[28rem] bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[140px] mix-blend-multiply dark:mix-blend-screen opacity-50 dark:opacity-100" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-violet-500/5 dark:bg-violet-500/8 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen opacity-50 dark:opacity-100" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">

          {/* LEFT — Text content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tighter mb-4 leading-tight"
            >
              <span className="block text-gradient">Fullstack</span>
              <span className="block">& DevOps</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-lg text-muted-foreground mb-8 max-w-lg"
            >
              {t.hero.desc}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap justify-center lg:justify-start gap-3 mb-10"
            >
              <Button size="lg" className="rounded-lg px-7 h-12 text-sm font-semibold neon-glow gap-2">
                <Download size={16} />
                {t.hero.downloadCV}
              </Button>
              <Button
                size="lg"
                variant="secondary"
                className="rounded-lg px-7 h-12 text-sm font-semibold glass-card border-white/10 hover:border-primary/50 gap-2"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {t.hero.contactMe}
                <ArrowRight size={16} />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-5"
            >
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-2 glass-card rounded-xl border-white/5 hover:border-primary/30"
              >
                <SiGithub size={20} />
              </a>
              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-2 glass-card rounded-xl border-white/5 hover:border-primary/30"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={profileData.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-[#25D366] transition-colors p-2 glass-card rounded-xl border-white/5 hover:border-[#25D366]/30"
              >
                <SiWhatsapp size={20} />
              </a>
              <a
                href={profileData.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-[#1877F2] transition-colors p-2 glass-card rounded-xl border-white/5 hover:border-[#1877F2]/30"
              >
                <SiFacebook size={20} />
              </a>
            </motion.div>
          </div>

          {/* RIGHT — Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col items-center justify-center order-1 lg:order-2 gap-5"
          >
            <div className="relative w-full max-w-sm lg:max-w-md">
              {/* Glow behind photo */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-cyan-500/15 to-violet-500/20 blur-2xl scale-105 rounded-full" />

              {/* Photo */}
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: '3/4', maxHeight: '520px' }}
              >
                <img
                  src={photo}
                  alt="Ruffin Rafanomezantsoa"
                  className="absolute inset-0 w-full h-full object-cover object-top drop-shadow-2xl"
                />
              </div>

              {/* Floating badge — experience */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -left-6 top-1/3 glass-card border-white/10 px-4 py-3 rounded-2xl shadow-xl z-10"
              >
                <div className="text-2xl font-display font-bold text-gradient">2+</div>
                <div className="text-xs text-muted-foreground font-medium leading-tight whitespace-pre-line">{t.hero.years}</div>
              </motion.div>

              {/* Floating badge — projects */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.0 }}
                className="absolute -right-6 bottom-1/3 glass-card border-white/10 px-4 py-3 rounded-2xl shadow-xl z-10"
              >
                <div className="text-2xl font-display font-bold text-gradient">15+</div>
                <div className="text-xs text-muted-foreground font-medium leading-tight whitespace-pre-line">{t.hero.projects}</div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
