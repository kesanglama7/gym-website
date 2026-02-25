import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Essential",
    price: "2,500",
    features: ["Gym floor access", "Group classes", "Locker room", "Free Wi-Fi"],
    popular: false,
  },
  {
    name: "Factory Pro",
    price: "5,500",
    features: [
      "Everything in Essential",
      "Personal training (2x/mo)",
      "Boxing & Muay Thai",
      "Nutrition planning",
      "Recovery zone access",
    ],
    popular: true,
  },
  {
    name: "Elite Athlete",
    price: "9,500",
    features: [
      "Everything in Pro",
      "Unlimited PT sessions",
      "Private training suite",
      "Competition prep",
      "24/7 gym access",
      "VIP events",
    ],
    popular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="section-padding grain-overlay" aria-label="Pricing">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <p className="text-primary font-heading text-sm tracking-widest mb-2">MEMBERSHIP</p>
          <h2 className="text-4xl md:text-5xl font-heading text-foreground">CHOOSE YOUR PLAN</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`glass-card p-8 flex flex-col relative ${
                plan.popular ? "border-primary/60 animate-pulse-lime" : ""
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 font-heading tracking-wider text-xs px-4">
                  MOST POPULAR
                </Badge>
              )}
              <h3 className="text-2xl font-heading text-foreground mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-heading text-foreground">NPR{plan.price}</span>
                <span className="text-muted-foreground font-body text-sm">/month</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm font-body text-muted-foreground">
                    <Check size={16} className="text-primary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.popular ? "default" : "outline"}
                className="w-full font-heading tracking-wider"
                aria-label={`Choose ${plan.name} plan`}
              >
                GET STARTED
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

