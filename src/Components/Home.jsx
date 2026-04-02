import React from "react";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  ArrowRight,
  Star,
  Clock,
  MapPin,
} from "lucide-react";

const RestaurantHero = () => {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVars = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="relative pt-36 lg:pt-44 min-h-screen overflow-hidden flex items-center bg-gradient-to-br from-white via-orange-50/30 to-white">
      
      {/* Background Glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-200/30 blur-3xl rounded-full" />

      {/* Abstract Shape */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-50/40 -z-10 rounded-l-[120px] hidden lg:block" />

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <motion.div
          variants={containerVars}
          initial="hidden"
          animate="visible"
          className="flex flex-col space-y-8"
        >
          {/* Badge */}
          <motion.div
            variants={itemVars}
            className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm"
          >
            <Star size={14} fill="currentColor" />
            #1 Premium Dining Experience
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVars}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1]"
          >
            Taste the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
              Extraordinary
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVars}
            className="text-lg text-slate-500 max-w-lg leading-relaxed"
          >
            Experience an exquisite blend of authentic spices and modern
            culinary craft, delivered fresh from our kitchen to your table.
          </motion.p>

          {/* CTA */}
          <motion.div variants={itemVars} className="flex flex-wrap gap-4">
            
            {/* Primary */}
            <button className="relative flex items-center gap-2 px-8 py-4 rounded-2xl font-bold overflow-hidden group">
              <span className="relative z-10 text-white flex items-center gap-2">
                Order Online
                <ShoppingCart
                  size={20}
                  className="group-hover:translate-x-1 transition"
                />
              </span>

              <span className="absolute inset-0 bg-slate-900"></span>
              <span className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 opacity-0 group-hover:opacity-100 transition duration-300"></span>
            </button>

            {/* Secondary */}
            <button className="flex items-center gap-2 border-2 border-slate-200 hover:border-orange-500 hover:text-orange-500 px-8 py-4 rounded-2xl font-bold transition-all">
              Explore Menu
              <ArrowRight size={20} />
            </button>
          </motion.div>

          {/* Info */}
          <motion.div
            variants={itemVars}
            className="flex items-center gap-10 pt-6 border-t border-slate-100"
          >
            <div>
              <div className="flex items-center gap-2 text-slate-800 font-bold">
                <Clock size={18} className="text-orange-500" />
                30-45 min
              </div>
              <span className="text-xs text-slate-400">
                Average Delivery
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 text-slate-800 font-bold">
                <MapPin size={18} className="text-orange-500" />
                Indiranagar, BLR
              </div>
              <span className="text-xs text-slate-400">
                Current Location
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center items-center"
        >
          {/* Glow */}
          <div className="absolute w-[420px] h-[420px] bg-orange-300/20 blur-3xl rounded-full" />

          {/* Floating Image */}
          <motion.div
            animate={{ y: [0, -25, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="relative z-10"
          >
            <img
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=900"
              alt="Food"
              className="w-[400px] md:w-[480px] rounded-full shadow-[0_40px_60px_rgba(249,115,22,0.35)]"
            />
          </motion.div>

          {/* Rotating Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute w-[500px] h-[500px] border border-dashed border-orange-200 rounded-full"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default RestaurantHero;