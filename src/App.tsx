import { 
  Menu, 
  Search, 
  User, 
  ShoppingBag, 
  X, 
  ArrowRight, 
  Star, 
  Play, 
  Linkedin,
  ShieldCheck,
  Leaf,
  Heart,
  Users,
  MapPin,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

// --- Types ---
interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  onSale: boolean;
}

interface Testimonial {
  id: number;
  name: string;
  quote: string;
  avatar: string;
}

// --- Components ---

const Header = ({ onCartClick, onMenuClick }: { onCartClick: () => void, onMenuClick: () => void }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-primary-bg/80 backdrop-blur-md border-b border-text-primary/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Left: Menu */}
        <button onClick={onMenuClick} className="p-2 hover:bg-text-primary/5 rounded-full transition-colors">
          <Menu className="w-6 h-6 stroke-[1.5]" />
        </button>

        {/* Center: Logo */}
        <div className="flex items-center gap-1 cursor-pointer">
          <h1 className="text-xl font-bold tracking-tighter flex items-center">
            SHUDDH SWAD
            <span className="w-1.5 h-1.5 bg-action rounded-full ml-1 mb-3"></span>
          </h1>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-2">
          <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="p-2 hover:bg-text-primary/5 rounded-full transition-colors">
            <Search className="w-5 h-5 stroke-[1.5]" />
          </button>
          <button className="p-2 hover:bg-text-primary/5 rounded-full transition-colors hidden sm:block">
            <User className="w-5 h-5 stroke-[1.5]" />
          </button>
          <button onClick={onCartClick} className="p-2 hover:bg-text-primary/5 rounded-full transition-colors relative">
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-action rounded-full"></span>
          </button>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="absolute top-full left-0 w-full bg-[#F5F1E6] border-b border-text-primary/10 overflow-hidden"
          >
            <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-4">
              <input 
                type="text" 
                placeholder="Search..." 
                autoFocus
                className="w-full bg-transparent border-none outline-none text-lg font-light placeholder:text-text-primary/40"
              />
              <button onClick={() => setIsSearchOpen(false)}>
                <X className="w-5 h-5 opacity-50" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: "Celebrate Republic Day",
      subtitle: "Pure taste of Shuddh Swad",
      image: "https://picsum.photos/seed/thekua1/1200/600?blur=2"
    },
    {
      title: "Authentic Tradition",
      subtitle: "Handcrafted with hygiene",
      image: "https://picsum.photos/seed/thekua2/1200/600?blur=2"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[60vh] sm:h-[70vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img 
            src={slides[currentSlide].image} 
            alt="Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-white text-center px-4">
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl sm:text-6xl font-serif font-bold mb-4"
            >
              {slides[currentSlide].title}
            </motion.h2>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg sm:text-xl font-light opacity-90"
            >
              {slides[currentSlide].subtitle}
            </motion.p>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`w-2 h-2 rounded-full transition-all ${currentSlide === i ? 'bg-white w-6' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </section>
  );
};

const ProductCard = ({ product }: { product: Product; key?: any }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="group relative bg-white card-radius overflow-hidden shadow-sm hover:shadow-md transition-all"
    >
      {product.onSale && (
        <div className="absolute top-3 left-3 z-10 w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-[10px] font-bold text-white">
          SALE
        </div>
      )}
      <div className="aspect-square overflow-hidden bg-[#F9F9F9]">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-4">
        <h3 className="text-sm font-medium mb-1">{product.name}</h3>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-action font-bold">Rs. {product.price.toFixed(2)}</span>
          {product.onSale && (
            <span className="text-xs text-text-primary/40 line-through">Rs. {product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        <button className="w-full border border-action text-action pill-button text-sm font-medium hover:bg-action hover:text-white">
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

const TestimonialSlider = () => {
  const testimonials: Testimonial[] = [
    { id: 1, name: "Anjali Sharma", quote: "The most authentic Thekua I've had in years. Reminds me of home.", avatar: "https://i.pravatar.cc/150?u=1" },
    { id: 2, name: "Rajesh Kumar", quote: "Hygiene and taste both are top-notch. Highly recommended!", avatar: "https://i.pravatar.cc/150?u=2" },
    { id: 3, name: "Priya Singh", quote: "Perfect sweetness and crunch. My kids love it!", avatar: "https://i.pravatar.cc/150?u=3" },
  ];

  return (
    <div className="py-12 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-serif text-center mb-10">Our customers <span className="text-red-500">❤️</span> our Thekua</h2>
        <div className="flex overflow-x-auto gap-6 pb-8 no-scrollbar snap-x">
          {testimonials.map((t) => (
            <div key={t.id} className="flex-shrink-0 w-[300px] sm:w-[400px] bg-white p-6 rounded-full shadow-[0px_4px_10px_rgba(0,0,0,0.05)] flex items-center gap-4 snap-center">
              <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-full object-cover" />
              <div>
                <p className="text-sm italic text-text-primary/80 mb-1">"{t.quote}"</p>
                <p className="text-xs font-bold text-text-primary">{t.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const VideoGallery = () => {
  return (
    <div className="py-12 max-w-7xl mx-auto px-4">
      <h2 className="text-xl font-bold mb-6">Real Stories, Real Taste</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="aspect-[9/16] bg-gray-200 rounded-xl relative overflow-hidden group cursor-pointer">
            <img 
              src={`https://picsum.photos/seed/video${i}/400/700`} 
              alt="Video thumbnail" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="w-12 h-12 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-white fill-white" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const BrandStory = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid sm:grid-cols-2 gap-12 items-center mb-16">
          <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/seed/founder1/400/600" alt="Founder" className="rounded-xl sepia-filter" referrerPolicy="no-referrer" />
            <img src="https://picsum.photos/seed/founder2/400/600" alt="Founder" className="rounded-xl sepia-filter mt-8" referrerPolicy="no-referrer" />
            <div className="col-span-2 flex justify-center gap-4 mt-4">
              <div className="text-center">
                <p className="font-bold text-sm">Founder Name</p>
                <Linkedin className="w-4 h-4 mx-auto mt-1 text-blue-600 cursor-pointer" />
              </div>
              <div className="text-center">
                <p className="font-bold text-sm">Co-Founder Name</p>
                <Linkedin className="w-4 h-4 mx-auto mt-1 text-blue-600 cursor-pointer" />
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-serif mb-6">Our Story</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold">1</div>
                <div>
                  <h4 className="font-bold mb-1">The Beginning</h4>
                  <p className="text-sm text-text-primary/70">Sparked by a vision of hygiene and authentic taste in traditional snacks.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold">2</div>
                <div>
                  <h4 className="font-bold mb-1">The First Step</h4>
                  <p className="text-sm text-text-primary/70">Transitioning from a home kitchen to a disciplined, hygienic production unit.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold">3</div>
                <div>
                  <h4 className="font-bold mb-1">Today & Beyond</h4>
                  <p className="text-sm text-text-primary/70">Growing as a trusted name for health-conscious lovers of traditional sweets.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TrustSection = () => {
  const values = [
    { icon: <ShieldCheck className="w-6 h-6" />, title: "Quality", desc: "Premium ingredients only" },
    { icon: <Leaf className="w-6 h-6" />, title: "Sustainability", desc: "Eco-friendly packaging" },
    { icon: <Heart className="w-6 h-6" />, title: "Health", desc: "No artificial additives" },
    { icon: <Users className="w-6 h-6" />, title: "Community", desc: "Supporting local artisans" },
  ];

  return (
    <section className="py-16 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-16">
          {values.map((v, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-action">
                {v.icon}
              </div>
              <h4 className="font-bold mb-1">{v.title}</h4>
              <p className="text-xs text-text-primary/60">{v.desc}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-text-primary/5 pt-12">
          <p className="text-center text-sm font-medium opacity-40 mb-8 uppercase tracking-widest">Featured In</p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['Amazon', 'Flipkart', 'Meesho', 'DNA', 'Zee News'].map((logo) => (
              <span key={logo} className="text-xl font-bold cursor-default">{logo}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white pt-16">
      <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-3 gap-12 pb-12">
        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center">
            SHUDDH SWAD
            <span className="w-1.5 h-1.5 bg-action rounded-full ml-1"></span>
          </h3>
          <p className="text-sm text-text-primary/70 mb-6 max-w-xs">
            Bringing you the pure taste of tradition with every bite. Handcrafted Thekua made with love and hygiene.
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 bg-text-primary/5 rounded-full flex items-center justify-center hover:bg-action hover:text-white transition-colors cursor-pointer">
              <Linkedin className="w-4 h-4" />
            </div>
            {/* Add more social icons here */}
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm text-text-primary/70">
            <li className="hover:text-action cursor-pointer">Track Order</li>
            <li className="hover:text-action cursor-pointer">FAQ</li>
            <li className="hover:text-action cursor-pointer">Privacy Policy</li>
            <li className="hover:text-action cursor-pointer">Terms of Service</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Get in Touch</h4>
          <ul className="space-y-4 text-sm text-text-primary/70">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 flex-shrink-0 text-action" />
              <span>123 Tradition Lane, Kolkata, West Bengal, India</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 flex-shrink-0 text-action" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex gap-3">
              <Mail className="w-5 h-5 flex-shrink-0 text-action" />
              <span>contact@shuddhswad.shop</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="bg-[#222222] py-4 text-center">
        <p className="text-[10px] text-white/40 uppercase tracking-widest">
          © 2026 SHUDDH SWAD. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};

const SideDrawer = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 z-[70] h-full w-[80%] max-w-sm bg-primary-bg shadow-2xl p-6"
          >
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-xl font-bold">Menu</h2>
              <button onClick={onClose}><X className="w-6 h-6" /></button>
            </div>
            <nav className="space-y-6">
              {['Home', 'Shop All', 'Our Story', 'Wholesale', 'Contact'].map((item) => (
                <a key={item} href="#" className="block text-2xl font-serif hover:text-action transition-colors">
                  {item}
                </a>
              ))}
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const CartDrawer = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-[70] h-full w-[80%] max-w-sm bg-white shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold">Shopping Bag</h2>
              <button onClick={onClose}><X className="w-6 h-6" /></button>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-32 h-32 bg-primary-bg rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-12 h-12 text-text-primary/20" />
              </div>
              <h3 className="text-lg font-bold mb-2">Your bag is empty</h3>
              <p className="text-sm text-text-primary/50 mb-8">Looks like you haven't added anything to your bag yet.</p>
              <button 
                onClick={onClose}
                className="w-full bg-action text-white pill-button font-bold"
              >
                Continue Shopping
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const products: Product[] = [
    { id: 1, name: "Classic Wheat Thekua (500g)", price: 299, originalPrice: 399, image: "https://picsum.photos/seed/p1/600/600", onSale: true },
    { id: 2, name: "Jaggery Special Thekua (500g)", price: 349, originalPrice: 349, image: "https://picsum.photos/seed/p2/600/600", onSale: false },
    { id: 3, name: "Dry Fruit Loaded Thekua (250g)", price: 499, originalPrice: 599, image: "https://picsum.photos/seed/p3/600/600", onSale: true },
    { id: 4, name: "Traditional Festive Pack", price: 899, originalPrice: 899, image: "https://picsum.photos/seed/p4/600/600", onSale: false },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header onCartClick={() => setIsCartOpen(true)} onMenuClick={() => setIsMenuOpen(true)} />
      
      <main className="flex-grow">
        <Hero />
        
        <section className="py-16 max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="text-xs font-bold text-action uppercase tracking-widest mb-2">Our Collection</p>
              <h2 className="text-3xl font-serif">Featured Products</h2>
            </div>
            <button className="text-sm font-bold flex items-center gap-2 hover:text-action transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <TestimonialSlider />
        <VideoGallery />
        <BrandStory />
        <TrustSection />
      </main>

      <Footer />

      <SideDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
