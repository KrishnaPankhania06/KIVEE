import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

interface Testimonial {
  name: string;
  image: string;
  rating: number;
  text: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

export default function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <motion.div
        className="relative bg-gradient-to-br from-white to-[#F5E7DF]/30 rounded-3xl p-8 shadow-lg border border-[#E9C9C1]/20 h-full"
        whileHover={{
          y: -10,
          boxShadow: "0 30px 60px rgba(212, 175, 55, 0.15)",
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Quote Icon */}
        <div className="absolute top-6 right-6 text-[#D4AF37]/20">
          <Quote className="w-16 h-16" />
        </div>

        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
          ))}
        </div>

        {/* Testimonial Text */}
        <p className="text-[#171717]/80 mb-8 relative z-10 leading-relaxed">
          "{testimonial.text}"
        </p>

        {/* Customer Info */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-full overflow-hidden ring-4 ring-[#D4AF37]/20">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-full h-full object-cover"
              />
            </div>
            <motion.div
              className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-[#E9C9C1] to-[#D4AF37] rounded-full flex items-center justify-center"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <svg
                className="w-3 h-3 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </motion.div>
          </div>

          <div>
            <div className="text-[#171717]" style={{ fontFamily: 'Playfair Display, serif' }}>
              {testimonial.name}
            </div>
            <div className="text-sm text-[#171717]/60">Verified Customer</div>
          </div>
        </div>

        {/* Decorative Gradient */}
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-[#D4AF37]/10 to-transparent rounded-3xl pointer-events-none" />
      </motion.div>
    </motion.div>
  );
}
