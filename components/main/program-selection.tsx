import { motion } from "framer-motion";
import { Dumbbell, HandFist, Music, Flame, ArrowRight } from "lucide-react";

const programs = [
  {
    title: "Gym",
    icon: Dumbbell,
    description: "Full-spectrum strength and conditioning with state-of-the-art equipment.",
  },
  {
    title: "Boxing",
    icon: HandFist,
    description: "Sharpen your reflexes and build explosive power with expert coaching.",
  },
  {
    title: "Zumba",
    icon: Music,
    description: "High-energy dance fitness that torches calories and lifts your spirit.",
  },
  {
    title: "Muay Thai",
    icon: Flame,
    description: "The art of eight limbs. Discipline, power, and relentless conditioning.",
  },
];

export default function ProgramsSection () {
  return (
    <section id="programs" className="section-padding grain-overlay" aria-label="Programs">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-primary font-heading text-sm tracking-widest mb-2">WHAT WE OFFER</p>
          <h2 className="text-4xl md:text-5xl font-heading text-foreground">OUR PROGRAMS</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, i) => (
            <motion.article
              key={program.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="glass-card p-8 group cursor-pointer transition-shadow duration-300 hover:lime-glow border border-border/50 hover:border-primary/60"
            >
              <program.icon className="text-primary mb-6" size={36} />
              <h3 className="text-2xl font-heading text-foreground mb-3">{program.title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
                {program.description}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-primary text-sm font-body font-medium group/link"
                aria-label={`Learn more about ${program.title}`}
              >
                Learn More
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover/link:translate-x-1"
                />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

