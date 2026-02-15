import { motion } from "framer-motion";
import { Star } from "lucide-react";
import venueImg from "@/assets/venue-1.jpg";
import floristImg from "@/assets/vendor-florist.jpg";
import cakeImg from "@/assets/vendor-cake.jpg";
import photoImg from "@/assets/vendor-photo.jpg";
import cateringImg from "@/assets/vendor-catering.jpg";

const vendors = [
  { name: "Rosewood Estate", category: "Venue", image: venueImg, rating: 5 },
  { name: "Bloom & Petal", category: "Floral Design", image: floristImg, rating: 5 },
  { name: "Amore Patisserie", category: "Cake & Desserts", image: cakeImg, rating: 5 },
  { name: "Lumen Studios", category: "Photography", image: photoImg, rating: 5 },
  { name: "Saveur Catering", category: "Fine Dining", image: cateringImg, rating: 5 },
];

const VendorGallery = () => {
  return (
    <section id="vendors" className="py-24 md:py-32 gradient-warm">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-serif text-gold text-lg tracking-[0.25em] uppercase mb-3">Our Partners</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Featured Vendors
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {vendors.map((vendor, i) => (
            <motion.div
              key={vendor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group cursor-pointer ${i >= 3 ? "sm:col-span-1 lg:col-span-1" : ""}`}
            >
              <div className="relative overflow-hidden rounded-sm bg-card border border-border shadow-soft hover:shadow-elevated transition-all">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={vendor.image}
                    alt={`${vendor.name} - ${vendor.category}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5">
                  <p className="font-body text-xs text-gold tracking-[0.2em] uppercase mb-1">{vendor.category}</p>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">{vendor.name}</h3>
                  <div className="flex gap-0.5">
                    {Array.from({ length: vendor.rating }).map((_, j) => (
                      <Star key={j} size={14} className="fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VendorGallery;
