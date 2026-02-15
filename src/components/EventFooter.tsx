import { Heart } from "lucide-react";

const EventFooter = () => {
  return (
    <footer className="bg-foreground py-16">
      <div className="container mx-auto px-6 text-center">
        <h3 className="font-display text-3xl font-bold text-cream mb-2">
          Élan <span className="text-gold-light">Events</span>
        </h3>
        <p className="font-serif text-champagne/60 text-lg italic mb-8">
          Crafting moments that last forever
        </p>
        <div className="flex items-center justify-center gap-1 text-champagne/40 font-body text-sm">
          <span>Made with</span>
          <Heart size={14} className="text-gold fill-gold" />
          <span>for your special day</span>
        </div>
      </div>
    </footer>
  );
};

export default EventFooter;
