import { motion } from 'framer-motion';
import { NexoraLogo } from '@/components/Navigation/NexoraLogo';

export function LoadingScreen({ label = 'Initializing neural universe...' }: { label?: string }) {
  return (
    <div className="min-h-[60vh] w-full flex flex-col items-center justify-center gap-5 px-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="relative"
      >
        <div className="absolute inset-0 rounded-full bg-cyan-glow/20 blur-xl" />
        <NexoraLogo size={54} className="relative z-10" />
      </motion.div>
      <div className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-glow/80 animate-pulse">
        {label}
      </div>
    </div>
  );
}
