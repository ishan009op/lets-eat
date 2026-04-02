import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section className="py-32 bg-slate-50">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT - IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=900"
            alt="Restaurant interior"
            className="rounded-3xl shadow-xl w-full h-[500px] object-cover"
          />

          {/* Overlay Card */}
          <div className="absolute bottom-6 left-6 bg-white p-5 rounded-2xl shadow-lg">
            <p className="text-sm text-slate-500">Open Hours</p>
            <h4 className="font-bold text-slate-900">10:00 AM - 11:00 PM</h4>
          </div>
        </motion.div>

        {/* RIGHT - FORM */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100"
        >
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Book a Table
          </h2>

          <p className="text-slate-500 mb-8">
            Reserve your spot and enjoy a premium dining experience.
          </p>

          <form className="space-y-6">

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />

            <textarea
              rows="4"
              placeholder="Special Request"
              className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 resize-none"
            />

            <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-orange-500 transition hover:scale-105 active:scale-95">
              Reserve Now
            </button>

          </form>
        </motion.div>

      </div>
    </section>
  );
}