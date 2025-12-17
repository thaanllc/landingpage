import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Flame, Wind, Layers, Shield, Package } from 'lucide-react';

interface FeatureBlockProps {
  index: number;
  headline: string;
  benefit: string;
  deepBenefit: string;
  proofItems: string[];
}

const icons = [Flame, Wind, Layers, Shield, Package];

export function FeatureBlock({ index, headline, benefit, deepBenefit, proofItems }: FeatureBlockProps) {
  const Icon = icons[index % icons.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card border border-border rounded-xl p-6 md:p-8 hover:shadow-lg transition-shadow duration-300"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-[10px] bg-accent/10 flex items-center justify-center flex-shrink-0">
          <Icon className="w-6 h-6 text-accent" />
        </div>
        <div>
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Feature {index + 1}
          </span>
          <h3 className="headline-card text-foreground mt-1">{headline}</h3>
        </div>
      </div>

      <div className="space-y-4 ml-0 md:ml-16">
        <div>
          <p className="text-sm font-medium text-accent uppercase tracking-wide mb-1">Benefit</p>
          <p className="body-md text-foreground">{benefit}</p>
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-1">Deep Benefit</p>
          <p className="text-muted-foreground">{deepBenefit}</p>
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-2">Proof to Show</p>
          <ul className="space-y-2">
            {proofItems.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
