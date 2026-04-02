import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

const menuItems = [
  {
    name: "Grilled Chicken",
    price: "₹299",
    category: "Main Course",
   img: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&q=80&w=1200"
  },
  {
    name: "Pasta Alfredo",
    price: "₹249",
    category: "Italian",
    img: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&q=80&w=1000",
  },
  {
    name: "Veg Bowl",
    price: "₹199",
    category: "Healthy",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1000",
  },
  {
    name: "Burger Deluxe",
    price: "₹179",
    category: "Fast Food",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1000",
  },
  {
    name: "Paneer Tikka",
    price: "₹229",
    category: "Indian",
    img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=1000",
  },
  {
    name: "Pizza Margherita",
    price: "₹199",
    category: "Italian",
    img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&q=80&w=1000"
  },
];

export default function MenuSection() {
  return (
    <section className="py-28 bg-gradient-to-b from-white to-orange-50/30">
      <div className="container mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900">
            Explore Our Menu
          </h2>
          <p className="text-slate-500 mt-4">
            Crafted with passion. Served with perfection.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {menuItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              className="group relative rounded-3xl overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition duration-500" />

                {/* Category Badge */}
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold rounded-full">
                  {item.category}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 w-full p-6 text-white">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <p className="text-orange-300 font-semibold">
                      {item.price}
                    </p>
                  </div>

                  {/* Add Button */}
                  <button className="bg-orange-500 p-3 rounded-full shadow-lg hover:scale-110 transition">
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}