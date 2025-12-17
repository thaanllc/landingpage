import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

interface VideoProofCardProps {
  title: string;
  description: string;
  caption: string;
}

export function VideoProofCard({ title, description, caption }: VideoProofCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group"
    >
      {/* Video Thumbnail */}
      <div className="relative aspect-video bg-charcoal rounded-none overflow-hidden mb-4 cursor-pointer">
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/80 to-transparent" />
        
        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-accent/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
            <Play className="w-7 h-7 text-accent-foreground ml-1" fill="currentColor" />
          </div>
        </div>

        {/* Video Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="text-xs text-cream/70">{description}</p>
        </div>
      </div>

      <h4 className="font-display text-lg font-medium text-foreground mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground italic">"{caption}"</p>
      <p className="text-xs text-accent mt-3">
        Want the full test plan + calculator? Enter your email above.
      </p>
    </motion.div>
  );
}
