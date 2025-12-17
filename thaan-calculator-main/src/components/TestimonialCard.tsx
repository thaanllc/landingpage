import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  role: string;
  restaurant: string;
}

export function TestimonialCard({ quote, role, restaurant }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-card border border-border rounded-none p-6 relative"
    >
      <Quote className="w-8 h-8 text-accent/20 absolute top-4 right-4" />
      <p className="text-foreground italic mb-4 leading-relaxed">"{quote}"</p>
      <div className="text-sm">
        <span className="text-muted-foreground">{role}</span>
        <span className="text-accent mx-2">•</span>
        <span className="text-muted-foreground">{restaurant}</span>
      </div>
    </motion.div>
  );
}
