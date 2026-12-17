interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const configs = {
  sm: { box: 24, gap: 8, fs: 15 },
  md: { box: 32, gap: 10, fs: 20 },
  lg: { box: 44, gap: 12, fs: 27 },
} as const;

export function Logo({ size = 'md', className = '' }: LogoProps) {
  const c = configs[size];

  return (
    <span
      className={`inline-flex select-none items-center ${className}`}
      style={{ gap: c.gap }}
    >
      {/* Monogram tile */}
      <span
        aria-hidden="true"
        className="relative grid shrink-0 place-items-center bg-gradient-to-br from-primary to-cyan-300"
        style={{
          width: c.box,
          height: c.box,
          borderRadius: c.box * 0.28,
          boxShadow: '0 3px 12px -5px hsl(var(--primary) / 0.65)',
        }}
      >
        <span
          className="font-display font-bold leading-none text-[#06121a]"
          style={{ fontSize: c.box * 0.58, marginTop: '-0.04em' }}
        >
          R
        </span>
      </span>

      {/* Wordmark */}
      <span
        className="font-display font-bold leading-none tracking-[-0.02em] text-foreground"
        style={{ fontSize: c.fs }}
      >
        Ruffin<span className="text-primary">.</span>
      </span>
    </span>
  );
}
