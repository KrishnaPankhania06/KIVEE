import { motion } from "motion/react";
import { ReactNode } from "react";

interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
}

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

export default function FeatureCard({ feature, index }: FeatureCardProps) {
  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <motion.div
        className="relative bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-[#E9C9C1]/30 h-full overflow-hidden"
        whileHover={{
          y: -10,
          boxShadow: "0 30px 60px rgba(212, 175, 55, 0.2)",
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Gradient Background on Hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-[#E9C9C1]/20 via-[#F8D7D0]/20 to-[#D4AF37]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ zIndex: 0 }}
        />

        <div className="relative z-10">
          {/* Icon Container */}
          <motion.div
            className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-[#E9C9C1] to-[#D4AF37] flex items-center justify-center text-white shadow-lg"
            whileHover={{
              rotate: [0, -10, 10, -10, 0],
              scale: 1.1,
            }}
            transition={{ duration: 0.5 }}
          >
            {feature.icon}
          </motion.div>

          {/* Title */}
          <h3
            className="text-xl mb-3 text-[#171717]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            {feature.title}
          </h3>

          {/* Description */}
          <p className="text-[#171717]/70 leading-relaxed">
            {feature.description}
          </p>
        </div>

        {/* Decorative Corner Accent */}
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#D4AF37]/20 to-transparent rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-tr from-[#E9C9C1]/20 to-transparent rounded-full blur-2xl pointer-events-none" />

        {/* Shimmer Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none"
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 3,
          }}
        />
      </motion.div>
    </motion.div>
  );
}
