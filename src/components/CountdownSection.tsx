import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const EVENT_DATE = new Date("2026-06-15T16:00:00");

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const calculateTimeLeft = (): TimeLeft => {
  const diff = EVENT_DATE.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const CountdownBlock = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center bg-card border border-border rounded-sm shadow-soft">
      <span className="font-display text-4xl md:text-5xl font-bold text-foreground">
        {String(value).padStart(2, "0")}
      </span>
    </div>
    <span className="mt-3 font-body text-xs md:text-sm tracking-[0.25em] uppercase text-muted-foreground">
      {label}
    </span>
  </div>
);

const CountdownSection = () => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="countdown" className="py-24 md:py-32 gradient-warm">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-serif text-gold text-lg tracking-[0.25em] uppercase mb-3">
            Save the Date
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2">
            June 15, 2026
          </h2>
          <p className="font-body text-muted-foreground mb-12">
            The Grand Rosewood Estate — 4:00 PM
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center gap-4 md:gap-8"
        >
          <CountdownBlock value={timeLeft.days} label="Days" />
          <CountdownBlock value={timeLeft.hours} label="Hours" />
          <CountdownBlock value={timeLeft.minutes} label="Minutes" />
          <CountdownBlock value={timeLeft.seconds} label="Seconds" />
        </motion.div>
      </div>
    </section>
  );
};

export default CountdownSection;
