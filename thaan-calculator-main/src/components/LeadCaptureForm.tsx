import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Check, FileText, ClipboardList, BarChart3 } from 'lucide-react';

interface LeadCaptureFormProps {
  variant?: 'hero' | 'inline';
  showBenefits?: boolean;
}

export function LeadCaptureForm({ variant = 'hero', showBenefits = true }: LeadCaptureFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    restaurantName: '',
    cityState: '',
    stationType: '',
    buyFormat: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Get UTM parameters from URL
    const urlParams = new URLSearchParams(window.location.search);
    const hiddenFields = {
      utm_source: urlParams.get('utm_source') || '',
      utm_medium: urlParams.get('utm_medium') || '',
      utm_campaign: urlParams.get('utm_campaign') || '',
      utm_content: urlParams.get('utm_content') || '',
      utm_term: urlParams.get('utm_term') || '',
      landing_page_variant: 'main',
      timestamp: new Date().toISOString(),
    };

    // Submit to placeholder endpoint
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, ...hiddenFields }),
      });
    } catch (error) {
      // Silently handle - endpoint is placeholder
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 800);
  };

  if (isSuccess) {
    return (
      <div className="bg-card border border-border rounded-none p-6 md:p-8 text-center">
        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-accent" />
        </div>
        <h3 className="headline-card text-foreground mb-2">Check your inbox</h3>
        <p className="body-md text-muted-foreground">
          Calculator + 3-service test plan sent. If it doesn't pencil out, don't switch.
        </p>
      </div>
    );
  }

  const benefits = [
    { icon: FileText, text: 'Cost-per-cover worksheet (printable + spreadsheet-ready)' },
    { icon: ClipboardList, text: '3-service station test plan (1 station, simple scorecard)' },
    { icon: BarChart3, text: 'What to measure: relights/top-offs, ash time, temp range, smoke/flavor notes' },
  ];

  return (
    <div className={variant === 'hero' ? 'grid md:grid-cols-2 gap-8' : ''}>
      {showBenefits && variant === 'hero' && (
        <div className="space-y-4">
          <p className="eyebrow text-accent">What you'll get</p>
          <ul className="space-y-4">
            {benefits.map((benefit, i) => (
              <li key={i} className="flex gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-foreground/90 text-sm leading-relaxed pt-2">{benefit.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="email" className="text-foreground/80 text-sm">Email *</Label>
          <Input
            id="email"
            type="email"
            required
            placeholder="chef@restaurant.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="mt-1 bg-background border-border focus:border-accent"
          />
        </div>

        <div>
          <Label htmlFor="restaurant" className="text-foreground/80 text-sm">Restaurant name</Label>
          <Input
            id="restaurant"
            type="text"
            placeholder="Your restaurant"
            value={formData.restaurantName}
            onChange={(e) => setFormData({ ...formData, restaurantName: e.target.value })}
            className="mt-1 bg-background border-border focus:border-accent"
          />
        </div>

        <div>
          <Label htmlFor="cityState" className="text-foreground/80 text-sm">City / State</Label>
          <Input
            id="cityState"
            type="text"
            placeholder="Los Angeles, CA"
            value={formData.cityState}
            onChange={(e) => setFormData({ ...formData, cityState: e.target.value })}
            className="mt-1 bg-background border-border focus:border-accent"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="stationType" className="text-foreground/80 text-sm">Station type</Label>
            <Select
              value={formData.stationType}
              onValueChange={(value) => setFormData({ ...formData, stationType: value })}
            >
              <SelectTrigger className="mt-1 bg-background border-border">
                <SelectValue placeholder="Select..." />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="grill">Grill</SelectItem>
                <SelectItem value="robata">Robata</SelectItem>
                <SelectItem value="hearth">Hearth</SelectItem>
                <SelectItem value="kbbq">KBBQ</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="buyFormat" className="text-foreground/80 text-sm">Buy format</Label>
            <Select
              value={formData.buyFormat}
              onValueChange={(value) => setFormData({ ...formData, buyFormat: value })}
            >
              <SelectTrigger className="mt-1 bg-background border-border">
                <SelectValue placeholder="Select..." />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="bag">Bag</SelectItem>
                <SelectItem value="case">Case</SelectItem>
                <SelectItem value="pallet">Pallet</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          type="submit"
          variant="ember"
          size="xl"
          className="w-full mt-6"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Send the calculator'}
        </Button>

        <p className="text-xs text-muted-foreground text-center pt-2">
          No spam. Chef-to-chef. If it doesn't pencil out, don't switch.
        </p>

        <p className="text-center">
          <button
            type="button"
            className="text-sm text-accent hover:underline underline-offset-4"
          >
            Prefer pricing first? Price this for my buy format.
          </button>
        </p>
      </form>
    </div>
  );
}
