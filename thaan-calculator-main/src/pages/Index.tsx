import { HelmetProvider } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { SEO } from '@/components/SEO';
import { LeadCaptureForm } from '@/components/LeadCaptureForm';
import { FeatureBlock } from '@/components/FeatureBlock';
import { VideoProofCard } from '@/components/VideoProofCard';
import { TestStepCard } from '@/components/TestStepCard';
import { TestimonialCard } from '@/components/TestimonialCard';
import { ObjectionAccordion } from '@/components/ObjectionAccordion';
import { OrderingSection } from '@/components/OrderingSection';
import { StickyMobileCTA } from '@/components/StickyMobileCTA';
import { Button } from '@/components/ui/button';
import { Flame } from 'lucide-react';

const features = [
  {
    headline: "Predictable Burn Curve Through Service",
    benefit: "Steadier heat across the window, less 'hot then dead.'",
    deepBenefit: "Service confidence: repeatable doneness and timing across cooks, shifts, and busy nights—without constant fuel babysitting.",
    proofItems: [
      "Burn-curve temp log (time + grate/ambient) from a standard service window",
      "Ash volume photo after a fixed cook + end-of-night station photo",
      "30–60 sec wave-cadence clip: reload + coal-bed stability",
      "Short chef quote: 'what changed for service?'"
    ]
  },
  {
    headline: "Low-Ash, Cleaner Stations",
    benefit: "Less ash management, fewer airflow clogs, cleaner grates and cook zones.",
    deepBenefit: "Labor + sanitation wins: faster close, fewer headaches, and cleaner inspections—while keeping the station focused on food.",
    proofItems: [
      "Burn-curve temp log showing consistent performance",
      "Ash volume comparison photos",
      "Station cleanliness documentation",
      "Chef testimonial on cleanup time"
    ]
  },
  {
    headline: "Stable Coal Bed for Cooking in Waves",
    benefit: "A workable ember bed that holds up to repeated firing and reload cadence.",
    deepBenefit: "Throughput: fire in waves without resetting the station—protects ticket times and keeps cooks on execution, not recovery.",
    proofItems: [
      "Wave cadence video clip showing reload stability",
      "Temperature consistency logs",
      "Service throughput metrics",
      "Cook feedback on station management"
    ]
  },
  {
    headline: "Controlled Behavior for Calmer, Safer Lines",
    benefit: "Less popping/sparking and fewer unpredictable flare moments when run correctly.",
    deepBenefit: "Risk reduction: smoother training, fewer incidents, and less stress in guest-facing or tight-line environments.",
    proofItems: [
      "Safety incident comparison data",
      "Training ease documentation",
      "Spark/flare behavior video",
      "Line cook testimonials"
    ]
  },
  {
    headline: "Procurement-Ready: Proof, Ordering, and Consistency",
    benefit: "Built to be evaluated and justified—proof assets, pilot plan, and clear ordering options.",
    deepBenefit: "Purchasing confidence: you can defend the decision on performance + total cost-in-use (not vibes).",
    proofItems: [
      "Cost-per-cover comparison worksheet",
      "Ordering format options (bag/case/pallet)",
      "Consistency certification",
      "ROI calculation tools"
    ]
  }
];

const videos = [
  {
    title: "Burn Curve Through a Service Window",
    description: "Time-lapse + on-screen temp log over a 3–5 hour window.",
    caption: "Predictable heat means predictable tickets."
  },
  {
    title: "Ash + Airflow (End-of-Night Reality)",
    description: "Compare ash volume + airflow/dirty grate impacts after fixed cooks.",
    caption: "Low ash keeps stations cleaner and keeps airflow behaving."
  },
  {
    title: "Wave Cadence (Coal Bed Stability)",
    description: "Firing waves on skewers/proteins; show reload cadence without collapse.",
    caption: "Cook in waves without resetting your station."
  }
];

const testSteps = [
  "Choose one station (grill/robata/hearth) and one menu set.",
  "Run 3 services with your current fuel and 3 with Thaan (or alternate nights).",
  "Track: relights/top-offs, ash time, station temp range, and notes on flavor/smoke.",
  "Fill the cost-per-cover worksheet. If it doesn't win, don't switch."
];

const testimonials = [
  {
    quote: "Heat stayed steady through the push. Less babysitting.",
    role: "Chef",
    restaurant: "[Restaurant]"
  },
  {
    quote: "Close got faster. Ash was noticeably lower.",
    role: "Sous Chef",
    restaurant: "[Restaurant]"
  },
  {
    quote: "Coal bed held up to waves. Timing got easier.",
    role: "Chef de Partie",
    restaurant: "[Restaurant]"
  }
];

const objections = [
  {
    objection: "Your charcoal is expensive.",
    answer: "We measure cost-per-cover, not cost-per-bag. Premium wins when it reduces waste, relights, top-offs, and cleanup labor."
  },
  {
    objection: "We already have a supplier.",
    answer: "Great—run the controlled station test. If Thaan doesn't improve consistency and cleanup, don't switch."
  },
  {
    objection: "Charcoal is charcoal.",
    answer: "In service, variability is the enemy. Thaan is built for predictable burn behavior and a stable coal bed—so fire behaves like equipment."
  }
];

const Index = () => {
  return (
    <HelmetProvider>
      <SEO />
      <main className="min-h-screen bg-background">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30" />
          
          <div className="container-wide relative section-padding">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left: Copy */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className="eyebrow text-accent mb-4">Chef-grade fuel for restaurant stations</p>
                <h1 className="headline-display text-foreground mb-6 text-balance">
                  Make your fire behave like equipment.
                </h1>
                <p className="body-lg text-muted-foreground mb-8 max-w-xl">
                  Thaan Charcoal is built for service discipline—predictable heat, a stable coal bed, and low-ash performance—so your grill/robata/hearth runs cleaner, steadier, and with fewer mid-service surprises. Run a simple station test and see the numbers.
                </p>
                
                <div className="bg-card/50 border border-border rounded-lg p-4 mb-8 inline-flex items-center gap-3">
                  <Flame className="w-5 h-5 text-accent" />
                  <span className="text-sm text-foreground">
                    <strong>Get the Cost-Per-Cover Calculator + 3-Service Station Test Plan</strong> (PDF)
                  </span>
                </div>
              </motion.div>

              {/* Right: Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-lg"
              >
                <LeadCaptureForm variant="hero" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* FEATURE BLOCKS */}
        <section className="section-padding bg-secondary/30">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="eyebrow text-accent mb-3">Why Thaan</p>
              <h2 className="headline-section text-foreground">Built for service, not campfires.</h2>
            </motion.div>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <FeatureBlock
                  key={index}
                  index={index}
                  headline={feature.headline}
                  benefit={feature.benefit}
                  deepBenefit={feature.deepBenefit}
                  proofItems={feature.proofItems}
                />
              ))}
            </div>
          </div>
        </section>

        {/* MID-PAGE CTA */}
        <section className="section-padding bg-charcoal text-cream">
          <div className="container-tight text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="headline-section mb-4">Want to see if it wins in your station?</h2>
              <p className="body-md text-cream/70 mb-8 max-w-2xl mx-auto">
                We'll send a simple, controlled test you can run on one station over three services—plus a cost-per-cover worksheet to compare Thaan vs. your current fuel.
              </p>
              <div className="max-w-md mx-auto">
                <form className="space-y-4">
                  <input
                    type="email"
                    placeholder="chef@restaurant.com"
                    className="w-full h-12 px-4 rounded-lg bg-charcoal-light border border-cream/20 text-cream placeholder:text-cream/40 focus:outline-none focus:border-accent"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <select className="h-12 px-4 rounded-lg bg-charcoal-light border border-cream/20 text-cream focus:outline-none focus:border-accent appearance-none">
                      <option value="">Station type</option>
                      <option value="grill">Grill</option>
                      <option value="robata">Robata</option>
                      <option value="hearth">Hearth</option>
                      <option value="kbbq">KBBQ</option>
                    </select>
                    <select className="h-12 px-4 rounded-lg bg-charcoal-light border border-cream/20 text-cream focus:outline-none focus:border-accent appearance-none">
                      <option value="">Buy format</option>
                      <option value="bag">Bag</option>
                      <option value="case">Case</option>
                      <option value="pallet">Pallet</option>
                    </select>
                  </div>
                  <Button variant="ember" size="xl" className="w-full">
                    Get the test plan
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </section>

        {/* VIDEO PROOF SECTION */}
        <section className="section-padding">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="eyebrow text-accent mb-3">Proof</p>
              <h2 className="headline-section text-foreground mb-3">Proof in one station, in one week.</h2>
              <p className="body-md text-muted-foreground max-w-2xl mx-auto">
                Three short clips that show what operators care about: burn curve, ash/airflow, and wave cadence.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {videos.map((video, index) => (
                <VideoProofCard
                  key={index}
                  title={video.title}
                  description={video.description}
                  caption={video.caption}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 3-SERVICE TEST SECTION */}
        <section className="section-padding bg-secondary/30">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="eyebrow text-accent mb-3">The Test</p>
              <h2 className="headline-section text-foreground">Run the 3-Service Test</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {testSteps.map((step, index) => (
                <TestStepCard key={index} step={index + 1} title={step} />
              ))}
            </div>

            <div className="text-center">
              <Button variant="ember" size="lg">
                Get the worksheet + scorecard
              </Button>
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF */}
        <section className="section-padding">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="eyebrow text-muted-foreground mb-8">
                Used by teams who run live fire for a living
              </p>
              
              {/* Logo strip placeholder */}
              <div className="flex justify-center items-center gap-8 md:gap-16 mb-12 opacity-40">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-20 h-8 bg-muted rounded" />
                ))}
              </div>

              <h2 className="headline-section text-foreground mb-3">Chef-to-chef</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={index}
                  quote={testimonial.quote}
                  role={testimonial.role}
                  restaurant={testimonial.restaurant}
                />
              ))}
            </div>
          </div>
        </section>

        {/* OBJECTIONS SECTION */}
        <section className="section-padding bg-secondary/30">
          <div className="container-tight">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="eyebrow text-accent mb-3">Common Questions</p>
              <h2 className="headline-section text-foreground">Objections + proof-backed answers</h2>
            </motion.div>

            <ObjectionAccordion items={objections} />

            <div className="text-center mt-8">
              <Button variant="ember-outline" size="lg">
                Request a sample + pilot plan
              </Button>
            </div>
          </div>
        </section>

        {/* ORDERING SECTION */}
        <section className="section-padding">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="eyebrow text-accent mb-3">Procurement</p>
              <h2 className="headline-section text-foreground">Ordering + Fit</h2>
              <p className="body-md text-muted-foreground mt-3">Procurement-ready options for your operation.</p>
            </motion.div>

            <div className="bg-card border border-border rounded-xl p-6 md:p-10">
              <OrderingSection />
            </div>
          </div>
        </section>

        {/* FINAL CTA FOOTER */}
        <section className="section-padding bg-charcoal text-cream">
          <div className="container-tight text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Flame className="w-12 h-12 text-accent mx-auto mb-6" />
              <h2 className="headline-section mb-4">Ready to make live-fire service predictable?</h2>
              <p className="body-md text-cream/70 mb-8">
                Get the cost-per-cover calculator + 3-service test plan
              </p>

              <form className="max-w-md mx-auto">
                <div className="flex gap-3">
                  <input
                    type="email"
                    placeholder="chef@restaurant.com"
                    className="flex-1 h-14 px-4 rounded-lg bg-charcoal-light border border-cream/20 text-cream placeholder:text-cream/40 focus:outline-none focus:border-accent"
                  />
                  <Button variant="ember" size="xl">
                    Send it to me
                  </Button>
                </div>
              </form>

              <p className="text-xs text-cream/50 mt-6 max-w-md mx-auto">
                No spam. Chef-to-chef. We'll only use this to send the calculator + follow up about charcoal ordering. Unsubscribe anytime.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 bg-charcoal-deep text-cream/60">
          <div className="container-wide text-center text-sm">
            <p>© {new Date().getFullYear()} Thaan Charcoal. Built for chefs who run live fire.</p>
          </div>
        </footer>

        {/* Sticky Mobile CTA */}
        <StickyMobileCTA />
      </main>
    </HelmetProvider>
  );
};

export default Index;
