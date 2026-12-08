'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import BirthDateField from './BirthDateField';
import { calculateLifePath, calculatePersonalYear } from '@/lib/numerology';

export type CalcResult = { lifePath: number; personalYear: number; date: string };

type Props = {
  onResult: (result: CalcResult) => void;
};

export default function LifePathCalculator({ onResult }: Props) {
  const [birthDate, setBirthDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (!birthDate) return;
    onResult({
      lifePath: calculateLifePath(birthDate),
      personalYear: calculatePersonalYear(birthDate),
      date: birthDate,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col items-center gap-4">
      <div className="w-full max-w-sm">
        <BirthDateField id="birthdate" onChange={setBirthDate} showError={submitted} />
      </div>
      <motion.button
        type="submit"
        whileTap={{ scale: 0.98 }}
        style={{
          background: 'var(--color-accent)',
          color: '#FDFAF6',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 'var(--fs-10)',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          padding: '14px 16px',
          width: '100%',
          maxWidth: 384,
          whiteSpace: 'nowrap',
          border: 'none',
          borderRadius: 0,
          cursor: 'pointer',
          fontWeight: 'var(--fw-400)',
          transition: 'background 0.2s',
        }}
        onMouseEnter={(e) => { (e.target as HTMLElement).style.background = 'var(--color-accent-deep)'; }}
        onMouseLeave={(e) => { (e.target as HTMLElement).style.background = 'var(--color-accent)'; }}
      >
        Calculate life path number
      </motion.button>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'var(--fs-13)', fontWeight: 'var(--fw-400)', color: 'var(--color-muted)', marginTop: -4 }}>
        Try for free. No signup needed.
      </p>
    </form>
  );
}
