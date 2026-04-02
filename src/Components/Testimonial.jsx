import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Food Blogger",
    rating: 5,
    text: "Absolutely loved the food! Rich flavors and quick delivery. The butter chicken is easily the best in the city.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
  },
  {
    name: "Priya Verma",
    role: "Regular Customer",
    rating: 5,
    text: "Great experience overall. Packaging was neat and clean, and the food stayed piping hot until it arrived.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
  },
  {
    name: "Aman Singh",
    role: "Chef",
    rating: 4,
    text: "As someone in the industry, I'm impressed by the ingredient quality. A must-try for authentic flavors.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
  }
];

export default function PremiumTestimonials() {
  const [index, setIndex] = useState(0);

  // Cursor glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  return (
    <section className="relative py-24 bg-white overflow-hidden">

      {/* Subtle Glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        style={{
          background: `radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(249,115,22,0.08), transparent 80%)`,
        }}
      />

      <div className="relative z-10 container mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
           Why People Love Us
          </h2>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">

          {/* Card */}
          <div className="relative w-full md:w-2/3">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.97 }}
                transition={{ duration: 0.35 }}
                className="bg-orange-50/40 border border-orange-100 p-8 md:p-12 rounded-3xl shadow-[0_15px_40px_rgba(249,115,22,0.08)] relative overflow-hidden"
              >
                {/* Quote Icon */}
                <Quote className="absolute -top-4 -right-4 text-orange-200/30 w-24 h-24" />

                <div className="relative z-10">
                  
                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={
                          i < testimonials[index].rating
                            ? "fill-orange-500 text-orange-500"
                            : "text-slate-200"
                        }
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-xl md:text-2xl font-medium text-slate-800 leading-relaxed mb-8">
                    "{testimonials[index].text}"
                  </p>

                  {/* User */}
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonials[index].img}
                      className="w-14 h-14 rounded-xl object-cover hover:scale-105 transition-transform duration-300"
                      alt={testimonials[index].name}
                    />
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 leading-none mb-1">
                        {testimonials[index].name}
                      </h4>
                      <p className="text-xs font-semibold text-orange-600 uppercase tracking-widest">
                        {testimonials[index].role}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex md:flex-col gap-3">
            <button
              onClick={prev}
              className="p-4 rounded-full border border-slate-200 text-slate-400 hover:text-orange-500 hover:border-orange-500 hover:bg-orange-50 transition-all active:scale-90"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="p-4 rounded-full bg-slate-900 text-white hover:bg-orange-600 transition-all shadow-lg active:scale-90"
            >
              <ChevronRight size={24} />
            </button>
          </div>

        </div>

        {/* Dots */}
        <div className="flex justify-center mt-10 gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-400 ${
                i === index ? "w-10 bg-orange-500" : "w-3 bg-slate-200"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}