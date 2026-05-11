import { motion } from "motion/react";
import { Star, Sparkles, Heart, ShieldCheck, Leaf, Globe, Award, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";
import TestimonialCard from "./components/TestimonialCard";
import FeatureCard from "./components/FeatureCard";

export default function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const products = [
    {
      id: 1,
      name: "Radiant Glow Serum",
      price: 89,
      image: "https://images.unsplash.com/photo-1739980296455-3f8d6051ca20?w=600",
      rating: 4.9,
      category: "Skincare"
    },
    {
      id: 2,
      name: "Velvet Matte Lipstick",
      price: 45,
      image: "https://images.unsplash.com/photo-1608769515270-81ff7293e988?w=600",
      rating: 5.0,
      category: "Makeup"
    },
    {
      id: 3,
      name: "Luxury Foundation",
      price: 78,
      image: "https://images.unsplash.com/photo-1733171491730-95f0f284b350?w=600",
      rating: 4.8,
      category: "Makeup"
    },
    {
      id: 4,
      name: "Hydrating Face Cream",
      price: 95,
      image: "https://images.unsplash.com/photo-1778451510207-24f1e204f465?w=600",
      rating: 4.9,
      category: "Skincare"
    },
    {
      id: 5,
      name: "Rose Gold Compact",
      price: 68,
      image: "https://images.unsplash.com/photo-1602532381225-eec578361933?w=600",
      rating: 4.7,
      category: "Makeup"
    },
    {
      id: 6,
      name: "Signature Perfume",
      price: 125,
      image: "https://images.unsplash.com/photo-1600852435692-8f34756456e5?w=600",
      rating: 5.0,
      category: "Fragrance"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      image: "https://images.unsplash.com/photo-1761207054290-6d855fce88b3?w=400",
      rating: 5,
      text: "KIVEE has transformed my skincare routine! The glow serum is absolutely magical. My skin has never looked better."
    },
    {
      name: "Emma Chen",
      image: "https://images.unsplash.com/photo-1774348599868-8e4bec62eafe?w=400",
      rating: 5,
      text: "The quality is outstanding and the products feel so luxurious. I love that everything is cruelty-free and natural."
    },
    {
      name: "Maya Patel",
      image: "https://images.unsplash.com/photo-1757942653773-a18ca4d51b3a?w=400",
      rating: 5,
      text: "Best beauty purchase I've made this year! The foundation matches perfectly and lasts all day. Highly recommend!"
    }
  ];

  const features = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Long Lasting Formula",
      description: "Premium ingredients that stay fresh and vibrant all day"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Skin Friendly",
      description: "Dermatologically tested and safe for all skin types"
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Vegan Ingredients",
      description: "100% cruelty-free and plant-based formulations"
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Premium Quality",
      description: "Luxury beauty products crafted with excellence"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Worldwide Shipping",
      description: "Fast and secure delivery to your doorstep"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Trusted by Thousands",
      description: "Join our community of beauty enthusiasts"
    }
  ];

  const instagramImages = [
    "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500",
    "https://images.unsplash.com/photo-1760621393386-3906922b0b78?w=500",
    "https://images.unsplash.com/photo-1671288239289-f01976a87c43?w=500",
    "https://images.unsplash.com/photo-1640059561121-50aa4971e480?w=500",
    "https://images.unsplash.com/photo-1723150512429-bfa92988d845?w=500",
    "https://images.unsplash.com/photo-1758188753373-5b01a0fc6d9d?w=500"
  ];

  return (
    <div className="min-h-screen bg-[#FFFDF9] overflow-x-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FFFDF9]/80 backdrop-blur-md border-b border-[#E9C9C1]/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl tracking-wider"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            <span className="text-[#171717]">KIVEE</span>
          </motion.div>
          <div className="hidden md:flex items-center gap-8 text-sm text-[#171717]">
            <a href="#products" className="hover:text-[#D4AF37] transition-colors">Products</a>
            <a href="#about" className="hover:text-[#D4AF37] transition-colors">About</a>
            <a href="#bestsellers" className="hover:text-[#D4AF37] transition-colors">Best Sellers</a>
            <a href="#testimonials" className="hover:text-[#D4AF37] transition-colors">Reviews</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-6 py-2 bg-gradient-to-r from-[#E9C9C1] via-[#F8D7D0] to-[#D4AF37] text-[#171717] rounded-full hover:shadow-lg transition-all duration-300">
              Shop Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFFDF9] via-[#F5E7DF] to-[#E9C9C1]/30" />

        {/* Animated Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#D4AF37]/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p
              className="text-[#D4AF37] mb-4 tracking-widest"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              PREMIUM BEAUTY
            </motion.p>
            <h1
              className="text-6xl md:text-7xl mb-6 text-[#171717]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Reveal Your
              <br />
              <span className="bg-gradient-to-r from-[#E9C9C1] via-[#F8D7D0] to-[#D4AF37] bg-clip-text text-transparent">
                Natural Glow
              </span>
            </h1>
            <p className="text-lg text-[#171717]/70 mb-8 max-w-md">
              Where elegance meets confidence. Discover luxury beauty products crafted with natural ingredients and modern science.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-[#171717] text-[#FFFDF9] rounded-full hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                Shop Now
              </button>
              <button className="px-8 py-4 border-2 border-[#171717] text-[#171717] rounded-full hover:bg-[#171717] hover:text-[#FFFDF9] transition-all duration-300">
                Explore Collection
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-3xl mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>50K+</div>
                <div className="text-sm text-[#171717]/60">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>100%</div>
                <div className="text-sm text-[#171717]/60">Cruelty Free</div>
              </div>
              <div>
                <div className="text-3xl mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>4.9★</div>
                <div className="text-sm text-[#171717]/60">Average Rating</div>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 to-[#E9C9C1]/20 rounded-full blur-3xl" />
              <img
                src="https://images.unsplash.com/photo-1739979054787-719a848cd684?w=800"
                alt="Luxury Cosmetics"
                className="relative rounded-3xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-[#D4AF37]" />
        </motion.div>
      </section>

      {/* Featured Products Section */}
      <section id="products" className="py-24 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-5xl mb-4 text-[#171717]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Featured Products
            </h2>
            <p className="text-[#171717]/60 max-w-2xl mx-auto">
              Discover our curated collection of premium beauty essentials
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* About Brand Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-[#F5E7DF] to-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1774348599772-208e0c424958?w=800"
                alt="Natural Beauty"
                className="rounded-3xl shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2
                className="text-5xl mb-6 text-[#171717]"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Beauty Crafted for Confidence
              </h2>
              <p className="text-lg text-[#171717]/70 mb-8">
                At KIVEE, we believe true beauty comes from confidence and self-care. Our products are meticulously crafted with natural ingredients and cutting-edge science to enhance your natural radiance.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { title: "Clean Beauty", icon: "✨" },
                  { title: "Cruelty Free", icon: "🐰" },
                  { title: "Dermatologically Tested", icon: "🔬" },
                  { title: "Natural Ingredients", icon: "🌿" }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-[#E9C9C1]/20"
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(233, 201, 193, 0.2)" }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <div className="text-sm">{item.title}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section id="bestsellers" className="py-24 bg-[#171717] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-5xl mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Best Sellers
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Our most loved products chosen by beauty enthusiasts worldwide
            </p>
          </motion.div>

          <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide">
            {products.slice(0, 4).map((product, index) => (
              <motion.div
                key={product.id}
                className="min-w-[320px] bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, boxShadow: "0 30px 60px rgba(212, 175, 55, 0.3)" }}
              >
                <div className="relative mb-6 rounded-2xl overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-[#D4AF37] text-[#171717] px-3 py-1 rounded-full text-sm">
                    ★ {product.rating}
                  </div>
                </div>
                <h3 className="text-xl mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {product.name}
                </h3>
                <p className="text-white/60 text-sm mb-4">{product.category}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl">${product.price}</span>
                  <button className="px-6 py-2 bg-gradient-to-r from-[#E9C9C1] to-[#D4AF37] text-[#171717] rounded-full hover:shadow-lg transition-all">
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose KIVEE Section */}
      <section className="py-24 bg-gradient-to-br from-[#FFFDF9] via-[#F5E7DF] to-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-5xl mb-4 text-[#171717]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Why Choose KIVEE
            </h2>
            <p className="text-[#171717]/60 max-w-2xl mx-auto">
              Experience the perfect blend of luxury, quality, and care
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-5xl mb-4 text-[#171717]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              What Our Customers Say
            </h2>
            <p className="text-[#171717]/60 max-w-2xl mx-auto">
              Join thousands of happy customers who love KIVEE
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery Section */}
      <section className="py-24 bg-[#F5E7DF]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-5xl mb-4 text-[#171717]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Follow Us @KIVEE
            </h2>
            <p className="text-[#171717]/60 max-w-2xl mx-auto">
              Join our beauty community on Instagram
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {instagramImages.map((image, index) => (
              <motion.div
                key={index}
                className="relative aspect-square overflow-hidden rounded-2xl group cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={image}
                  alt={`Instagram ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Heart className="w-12 h-12 text-white" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-gradient-to-br from-[#E9C9C1] via-[#F8D7D0] to-[#D4AF37] relative overflow-hidden">
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-white/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-5xl mb-4 text-[#171717]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Join the KIVEE Beauty Club
            </h2>
            <p className="text-[#171717]/70 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter and get exclusive offers, beauty tips, and early access to new products
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full bg-white/90 backdrop-blur-sm text-[#171717] placeholder:text-[#171717]/50 border-2 border-transparent focus:border-white outline-none"
              />
              <button className="px-8 py-4 bg-[#171717] text-white rounded-full hover:bg-[#171717]/90 transition-all duration-300 whitespace-nowrap">
                Subscribe Now
              </button>
            </div>

            <p className="text-sm text-[#171717]/60 mt-4">
              Join 50,000+ beauty enthusiasts. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#171717] text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div
                className="text-2xl mb-4 tracking-wider"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                KIVEE
              </div>
              <p className="text-white/60 text-sm mb-6">
                Where elegance meets confidence. Premium beauty products for the modern woman.
              </p>
              <div className="flex gap-4">
                {['Instagram', 'Facebook', 'Twitter', 'Pinterest'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4AF37] flex items-center justify-center transition-colors"
                  >
                    {social[0]}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Shop All</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Best Sellers</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Sale</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Categories</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Skincare</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Makeup</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Fragrance</a></li>
                <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Gift Sets</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Contact Us</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>hello@kivee.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Beauty Lane</li>
                <li>New York, NY 10001</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>&copy; 2026 KIVEE. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Shipping Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
