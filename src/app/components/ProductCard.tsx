import { motion } from "motion/react";
import { Star, ShoppingCart, Eye } from "lucide-react";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  rating: number;
  category: string;
}

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#F5E7DF] to-[#E9C9C1]/20">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            animate={{
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.6 }}
          />

          {/* Floating Badge */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-sm">
            <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
            <span className="text-[#171717]">{product.rating}</span>
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4 bg-[#171717]/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white">
            {product.category}
          </div>

          {/* Hover Overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 to-transparent flex items-end justify-center pb-6 gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <button className="px-4 py-2 bg-white text-[#171717] rounded-full hover:bg-[#D4AF37] hover:text-white transition-all flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Quick View
            </button>
          </motion.div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          <h3
            className="text-xl mb-2 text-[#171717]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            {product.name}
          </h3>

          <div className="flex items-center justify-between mt-4">
            <span className="text-2xl text-[#171717]" style={{ fontFamily: 'Playfair Display, serif' }}>
              ${product.price}
            </span>
            <motion.button
              className="px-5 py-2 bg-gradient-to-r from-[#E9C9C1] to-[#D4AF37] text-[#171717] rounded-full hover:shadow-lg transition-all flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </motion.button>
          </div>
        </div>

        {/* Glow Effect on Hover */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{
            boxShadow: isHovered ? '0 0 40px rgba(212, 175, 55, 0.4)' : 'none',
          }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}
