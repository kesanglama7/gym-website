import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const stats = [
  { value: "15K+", label: "Members" },
  { value: "50+", label: "Programs" },
  { value: "98%", label: "Retention" },
];

const heroImage = "/assets/hero-abstract.jpg"
export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center grain-overlay overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt=""
          fill
          aria-hidden="true"
          className="w-full h-full object-cover opacity-20 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80" />
      </div>

      {/* Animated accent shapes */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full opacity-10 blur-3xl"
        style={{ background: "hsl(73 100% 50%)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/3 w-48 h-48 rounded-full opacity-5 blur-2xl"
        style={{ background: "hsl(73 100% 50%)" }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Decorative lines */}
      <div className="absolute top-0 left-1/2 w-px h-32 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-1/3 w-px h-48 bg-gradient-to-t from-transparent via-primary/10 to-transparent" />

      <div className="relative max-w-7xl mx-auto w-full px-6 pt-28 pb-16 lg:pt-0 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[80vh]">
          {/* Left content — 7 cols */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-px w-10 bg-primary" />
              <p className="text-primary font-heading text-xs tracking-[0.3em]">
                ELITE PERFORMANCE TRAINING
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] font-heading text-foreground leading-[0.85] mb-8"
            >
              BUILT IN
              <br />
              THE{" "}
              <span className="relative inline-block">
                <span className="text-gradient-lime">FACTORY</span>
                <motion.span
                  className="absolute -bottom-2 left-0 h-1 bg-primary rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-muted-foreground font-body text-lg md:text-xl max-w-lg mb-10 leading-relaxed"
            >
              Where raw discipline meets cutting-edge training. Push past your
              limits. Forge your strongest self in the factory.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex flex-wrap gap-4 mb-14"
            >
              <Button
                size="lg"
                className="font-heading tracking-wider gap-2 text-base px-8"
                aria-label="Start your journey"
              >
                START YOUR JOURNEY <ArrowRight size={18} />
              </Button>
              <Button
                size="lg"
                className="font-heading tracking-wider gap-2 text-base text-muted-foreground bg-transparent hover:bg-transparent"
                aria-label="Watch video"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-full border border-primary/40 mr-1">
                  <Play size={14} className="text-primary ml-0.5" />
                </span>
                WATCH VIDEO
              </Button>
            </motion.div>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex gap-10 border-t border-border/50 pt-8"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + i * 0.15, duration: 0.4 }}
                >
                  <p className="text-3xl md:text-4xl font-heading text-primary">{stat.value}</p>
                  <p className="text-xs font-body text-muted-foreground tracking-wider mt-1">
                    {stat.label.toUpperCase()}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right visual — 5 cols */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            className="lg:col-span-5 relative hidden lg:flex items-center justify-center"
          >
            {/* Glowing ring behind image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-80 h-80 xl:w-96 xl:h-96 rounded-full border border-primary/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-64 h-64 xl:w-80 xl:h-80 rounded-full border border-primary/10"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
            </div>

            {/* Central image */}
            <div className="relative w-72 h-72 xl:w-80 xl:h-80 rounded-full overflow-hidden lime-glow">
              <Image
                src={heroImage}
                fill
                alt="Abstract geometric fitness design"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute bottom-10 -left-4 glass-card px-5 py-3 flex items-center gap-3"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-heading text-foreground tracking-wider">
                24/7 OPEN NOW
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ opacity: [0.3, 0.8, 0.3], y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[10px] font-heading text-muted-foreground tracking-[0.3em]">
          SCROLL
        </span>
        <span className="w-px h-6 bg-primary/40" />
      </motion.div>
    </section>
  );
};
