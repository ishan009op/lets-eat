import { motion } from "framer-motion";

const offers = [
  {
    title: "Flat 40% OFF",
    desc: "On orders above ₹499",
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=900",
    className: "col-span-2 row-span-2",
    badge: "🔥 Hot Deal",
  },
  {
    title: "Free Delivery",
    desc: "First order only",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=900",
  },
  {
    title: "Buy 1 Get 1",
    desc: "Selected dishes",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=900",
  },
  
  {
    title: "20% OFF",
    desc: "On desserts",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=900",
  },
  {
    title: "Midnight Sale",
    desc: "After 10PM only",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=900",
  },
  {
    title: "Chef’s Special",
    desc: "Limited dishes",
    img: "https://images.unsplash.com/photo-1559847844-d9d2bc807d82?auto=format&fit=crop&q=80&w=900",
  },
];

export default function OffersSection() {
  return (
    <section className="py-32 bg-slate-50">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900">
            Exclusive Offers
          </h2>
          <p className="text-slate-500 mt-3 text-lg">
            Grab your favorites at the best prices
          </p>
        </div>

        {/* 3x3 Bento Grid */}
        <div className="grid grid-cols-3 auto-rows-[140px] gap-6">

          {offers.map((offer, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className={`relative overflow-hidden rounded-[28px] group ${
                offer.className || ""
              }`}
            >
              {/* Image */}
              <img
                src={offer.img}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-4 left-4 right-4 text-white">

                {offer.badge && (
                  <span className="text-xs bg-orange-500 px-2 py-1 rounded-full font-bold mb-2 inline-block">
                    {offer.badge}
                  </span>
                )}

                <h3 className="font-black text-lg leading-tight">
                  {offer.title}
                </h3>

                <p className="text-white/80 text-xs">
                  {offer.desc}
                </p>
              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}