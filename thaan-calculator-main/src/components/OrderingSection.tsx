import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Package, Boxes, Truck, Check } from 'lucide-react';

const products = [
  'Thai-Style Charcoal',
  'Oak Large Lump',
  'High Desert Blend Briquettes',
  'Fatwood Fire Starters',
];

const formats = [
  { id: 'bag', label: 'Bag', icon: Package },
  { id: 'case', label: 'Case', icon: Boxes },
  { id: 'pallet', label: 'Pallet', icon: Truck },
];

export function OrderingSection() {
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);

  return (
    <div className="grid md:grid-cols-2 gap-8 items-start">
      <div>
        <h3 className="font-display text-xl font-medium text-foreground mb-4">What we sell</h3>
        <ul className="space-y-3">
          {products.map((product, i) => (
            <li key={i} className="flex items-center gap-3 text-muted-foreground">
              <Check className="w-4 h-4 text-accent" />
              {product}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-display text-xl font-medium text-foreground mb-4">Ordering formats</h3>
        <p className="text-sm text-muted-foreground mb-4">Select your preferred format for a quote:</p>
        
        <div className="grid grid-cols-3 gap-3 mb-6">
          {formats.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSelectedFormat(id)}
              className={`p-4 rounded-none border-2 transition-all duration-200 ${
                selectedFormat === id
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-card text-muted-foreground hover:border-accent/50'
              }`}
            >
              <Icon className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </div>

        <Button variant="ember" size="lg" className="w-full">
          Price this for my buy format
        </Button>
      </div>
    </div>
  );
}
