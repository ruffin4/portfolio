import { motion } from 'framer-motion';
import { skillCategories, additionalSkills } from '@/data/portfolio';
import * as Icons from 'react-icons/si';
import { useLang } from '@/lib/i18n';

/**
 * Some brand colors are either pure white (Express, Next.js) or very dark
 * (Prisma). On a light/dark surface they become invisible, so we fall back
 * to the foreground color for those.
 */
const isLowContrast = (hex: string) => {
  const raw = hex.replace('#', '');
  if (raw.length !== 6) return false;
  const r = parseInt(raw.slice(0, 2), 16) / 255;
  const g = parseInt(raw.slice(2, 4), 16) / 255;
  const b = parseInt(raw.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.86 || luminance < 0.18;
};

const SkillChip = ({ name, icon, color }: { name: string; icon: string; color: string }) => {
  // @ts-ignore
  const Icon = Icons[icon] || Icons.SiReact;
  const lowContrast = isLowContrast(color);

  return (
    <div className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary/60 px-3 py-1.5 transition-colors duration-200 hover:border-primary/40 hover:bg-secondary">
      <Icon
        aria-hidden
        className={lowContrast ? 'text-foreground/80' : undefined}
        style={lowContrast ? undefined : { color }}
        size={16}
      />
      <span className="text-[13px] font-medium text-foreground">{name}</span>
    </div>
  );
};

const rowAnim = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.07 },
  }),
};

export function Skills() {
  const { t } = useLang();

  const categories = skillCategories.map((cat, i) => ({
    ...cat,
    title: t.skills.categories[i] ?? cat.title,
    focus: t.skills.focus[i] ?? '',
  }));

  const alsoTags = additionalSkills;

  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-xs font-semibold tracking-widest text-primary uppercase mb-4">
            {t.skills.tag}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">{t.skills.title}</h2>
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-12 h-[3px] bg-primary rounded-full"
          />
        </motion.div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card/60">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
              variants={rowAnim}
              className="grid grid-cols-1 gap-4 border-b border-border px-5 py-6 transition-colors duration-200 last:border-b-0 hover:bg-secondary/20 md:grid-cols-[minmax(0,17rem)_1fr] md:items-center md:gap-8 md:px-8 md:py-7"
            >
              <div className="flex items-start gap-4">
                <span className="mt-[3px] select-none font-mono text-[11px] font-medium tracking-widest text-primary/80">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-foreground">{cat.title}</h3>
                  <p className="text-[13px] leading-relaxed text-muted-foreground">{cat.focus}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 md:justify-end">
                {cat.items.map((skill) => (
                  <SkillChip key={skill.name} {...skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2"
        >
          <span className="mr-1 text-[11px] font-semibold tracking-widest text-muted-foreground uppercase">
            {t.skills.also}
          </span>
          {alsoTags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-border/70 bg-secondary/40 px-2.5 py-1 text-xs font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
