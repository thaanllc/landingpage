import { motion } from 'framer-motion';

interface TestStepCardProps {
  step: number;
  title: string;
}

export function TestStepCard({ step, title }: TestStepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: step * 0.1 }}
      className="bg-card border border-border rounded-none p-5 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-20 h-20 -mr-6 -mt-6">
        <span className="text-7xl font-display font-bold text-accent/10">{step}</span>
      </div>
      
      <div className="relative">
        <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-semibold mb-3">
          {step}
        </div>
        <p className="text-foreground leading-relaxed">{title}</p>
      </div>
    </motion.div>
  );
}
