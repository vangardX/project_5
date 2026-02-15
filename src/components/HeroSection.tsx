import { motion } from "framer-motion";
import heroImage from "@/assets/hero-event.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Elegant event table setting with flowers and champagne"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-gold-light text-lg md:text-xl tracking-[0.3em] uppercase mb-4"
        >
          Crafting Unforgettable Moments
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-cream text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
        >
          Where Dreams
          <br />
          <span className="italic font-normal text-gold-light">Become Reality</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-champagne/90 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          From intimate weddings to grand galas, we bring your vision to life with elegance, precision, and a touch of magic.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#rsvp"
            className="gradient-gold text-cream font-body font-medium text-sm tracking-widest uppercase px-10 py-4 rounded-sm hover:opacity-90 transition-opacity"
          >
            RSVP Now
          </a>
          <a
            href="#timeline"
            className="border border-gold-light/40 text-cream font-body font-medium text-sm tracking-widest uppercase px-10 py-4 rounded-sm hover:bg-cream/10 transition-colors"
          >
            View Schedule
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-cream/40 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-cream/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
