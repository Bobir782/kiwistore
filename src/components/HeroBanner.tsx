import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-stone-50">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgb(0_0_0_/_0.03)_1px,_transparent_0)] bg-[length:32px_32px]" />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm font-medium text-stone-400 uppercase tracking-widest mb-4"
          >
            New Season 2026
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-stone-900 leading-[1.1] tracking-tight"
          >
            Curated
            <br />
            essentials for
            <br />
            <span className="text-stone-400">everyday life</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-base sm:text-lg text-stone-500 leading-relaxed max-w-lg"
          >
            Discover thoughtfully designed products across electronics,
            fashion, and home essentials. Quality meets intention in
            every item.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-stone-900">500+</p>
                <p className="text-xs text-stone-400 mt-0.5">Products</p>
              </div>
              <div className="w-px h-10 bg-stone-200" />
              <div className="text-center">
                <p className="text-2xl font-bold text-stone-900">12k+</p>
                <p className="text-xs text-stone-400 mt-0.5">Reviews</p>
              </div>
              <div className="w-px h-10 bg-stone-200" />
              <div className="text-center">
                <p className="text-2xl font-bold text-stone-900">4.8</p>
                <p className="text-xs text-stone-400 mt-0.5">Avg Rating</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
        >
          <span className="text-xs text-stone-400">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={16} className="text-stone-400" />
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative gradient blobs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-stone-200 rounded-full blur-[120px] opacity-40" />
      <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-stone-100 rounded-full blur-[120px] opacity-60" />
    </section>
  );
}
