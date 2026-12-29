import { useMemo } from 'react';

interface FloatingPetalsProps {
  petalCount?: number;
  goldCount?: number;
  className?: string;
}

export function FloatingPetals({
  petalCount = 12,
  goldCount = 14,
  className = '',
}: FloatingPetalsProps) {
  const petals = useMemo(() => {
    const colors = ['#EBC9CE', '#F2D7DC', '#DFB1B9', '#E6BFC7', '#F6E6E9'];
    return Array.from({ length: petalCount }, (_, i) => {
      const left = ((i * 19 + 7) % 94) + 3;
      const size = 10 + (i % 4) * 3.5;
      const duration = 14 + (i % 5) * 3.2;
      const delay = -(i * 2.1);
      const driftX = (i % 2 === 0 ? 1 : -1) * (35 + (i % 4) * 18);
      const spin = (i % 2 === 0 ? 1 : -1) * (240 + (i % 3) * 110);
      return {
        id: i,
        left: `${left}%`,
        size,
        duration: `${duration}s`,
        delay: `${delay}s`,
        driftX: `${driftX}px`,
        spin: `${spin}deg`,
        color: colors[i % colors.length],
      };
    });
  }, [petalCount]);

  const motes = useMemo(() => {
    return Array.from({ length: goldCount }, (_, i) => {
      const left = ((i * 29 + 11) % 92) + 4;
      const top = ((i * 23 + 9) % 86) + 7;
      const size = 2.5 + (i % 3) * 1.3;
      const duration = 6 + (i % 4) * 2;
      const delay = -(i * 0.9);
      return {
        id: i,
        left: `${left}%`,
        top: `${top}%`,
        size,
        duration: `${duration}s`,
        delay: `${delay}s`,
        gx: `${(i % 2 === 0 ? 1 : -1) * 10}px`,
        gy: `${-(10 + (i % 3) * 8)}px`,
      };
    });
  }, [goldCount]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <span
          key={`petal-${petal.id}`}
          className="animate-petal absolute top-0 block"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 1.3}px`,
              background: `radial-gradient(ellipse at 35% 30%, #FFFDF7 0%, ${petal.color} 58%, rgba(183, 123, 133, 0.55) 100%)`,
              borderRadius: '65% 35% 60% 40% / 55% 45% 55% 45%',
              '--duration': petal.duration,
              '--delay': petal.delay,
              '--drift-x': petal.driftX,
              '--spin': petal.spin,
            } as React.CSSProperties
          }
        />
      ))}

      {motes.map((mote) => (
        <span
          key={`mote-${mote.id}`}
          className="animate-gold-mote absolute rounded-full bg-[#C5A46D]"
          style={
            {
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              '--duration': mote.duration,
              '--delay': mote.delay,
              '--g-x': mote.gx,
              '--g-y': mote.gy,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
