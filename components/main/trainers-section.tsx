import { motion } from "framer-motion";
import { Instagram, Twitter } from "lucide-react";
import Image from "next/image";

const trainers = [
  { name: "Marcus Cole", specialty: "Strength & Conditioning", image: "/assets/trainer-1.jpg" },
  { name: "Elena Vasquez", specialty: "Boxing & HIIT", image: "/assets/trainer-2.jpg" },
  { name: "Kai Tanaka", specialty: "Muay Thai & MMA", image: "/assets/trainer-3.jpg" },
];

export default function TrainersSection() {
  return (
    <section id="trainers" className="section-padding" aria-label="Trainers">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <p className="text-primary font-heading text-sm tracking-widest mb-2">THE TEAM</p>
          <h2 className="text-4xl md:text-5xl font-heading text-foreground">MEET THE ELITES</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-4xl mx-auto">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="group text-center"
            >
              <div className="relative mx-auto w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden mb-6 border-2 border-border group-hover:border-primary transition-colors duration-300">
                <Image
                  src={trainer.image}
                  fill
                  alt={`${trainer.name}, ${trainer.specialty}`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300 flex items-end justify-center pb-3 opacity-0 group-hover:opacity-100">
                  <div className="flex gap-3">
                    <a href="#" aria-label={`${trainer.name} Instagram`} className="text-foreground hover:text-primary transition-colors">
                      <Instagram size={18} />
                    </a>
                    <a href="#" aria-label={`${trainer.name} Twitter`} className="text-foreground hover:text-primary transition-colors">
                      <Twitter size={18} />
                    </a>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-heading text-foreground">{trainer.name}</h3>
              <p className="text-muted-foreground font-body text-sm mt-1">{trainer.specialty}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

