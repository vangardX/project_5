import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";

const events = [
  { time: "3:30 PM", title: "Guest Arrival", location: "Grand Entrance", description: "Welcome cocktails and hors d'oeuvres" },
  { time: "4:00 PM", title: "Ceremony", location: "Garden Pavilion", description: "Exchange of vows under the floral arch" },
  { time: "5:00 PM", title: "Cocktail Hour", location: "Terrace Lounge", description: "Live jazz trio with signature cocktails" },
  { time: "6:30 PM", title: "Reception Dinner", location: "Grand Ballroom", description: "Five-course dinner with wine pairings" },
  { time: "8:30 PM", title: "First Dance & Toasts", location: "Grand Ballroom", description: "Celebration with speeches and dancing" },
  { time: "10:00 PM", title: "Evening Celebration", location: "Rooftop Garden", description: "DJ, dancing, dessert bar & sparkler send-off" },
];

const TimelineSection = () => {
  return (
    <section id="timeline" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-serif text-gold text-lg tracking-[0.25em] uppercase mb-3">The Schedule</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Event Timeline
          </h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex items-start mb-12 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } flex-row`}
            >
              {/* Dot */}
              <div className="absolute left-6 md:left-1/2 w-3 h-3 bg-gold rounded-full -translate-x-1.5 mt-2 z-10 ring-4 ring-background" />

              {/* Card */}
              <div
                className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${
                  i % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"
                }`}
              >
                <div className="bg-card border border-border rounded-sm p-6 shadow-soft hover:shadow-elevated transition-shadow">
                  <div className={`flex items-center gap-2 mb-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                    <Clock size={14} className="text-gold" />
                    <span className="font-body text-sm font-semibold text-gold">{event.time}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-1">{event.title}</h3>
                  <div className={`flex items-center gap-1 mb-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                    <MapPin size={12} className="text-muted-foreground" />
                    <span className="font-body text-xs text-muted-foreground tracking-wide">{event.location}</span>
                  </div>
                  <p className="font-body text-sm text-muted-foreground">{event.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
