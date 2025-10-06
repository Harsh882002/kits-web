import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "https://www.kitstechlearning.co.in/uploads/banner/gr65QDsCjP.jpeg",
    title: "CMIA's 7th Edition Of Energy Conclave 2024",
    subtitle: "Sustainable energy transition trends",
  },
  {
    image: "https://www.kitstechlearning.co.in/uploads/banner/arIU9hHs4k.jpg",
    title: "Future of Renewable Energy",
    subtitle: "Shaping tomorrow with innovation",
  },
  {
    image: "https://www.kitstechlearning.co.in/uploads/banner/arIU9hHs4k.jpg",
    title: "Green Technology Initiatives",
    subtitle: "Building a sustainable planet",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(0);

  // Auto slide every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Detect header height
  useEffect(() => {
    const header = document.getElementById("site-header");
    if (header) {
      setHeaderHeight(header.offsetHeight);
    }
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        marginTop: `${headerHeight}px`, // push slider below header
        height: `calc(120vh - ${headerHeight}px)`, // fit remaining viewport
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80 flex flex-col justify-center items-center text-center px-6">
            <motion.h2
              key={slides[current].title}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7 }}
              className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-xl"
            >
              {slides[current].title}
            </motion.h2>
            <motion.p
              key={slides[current].subtitle}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg md:text-2xl text-gray-200 max-w-3xl leading-relaxed"
            >
              {slides[current].subtitle}
            </motion.p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-6 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-md p-3 rounded-full text-white transition shadow-xl"
      >
        <ChevronLeft size={32} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-6 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-md p-3 rounded-full text-white transition shadow-xl"
      >
        <ChevronRight size={32} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3.5 h-3.5 rounded-full transition-all ${
              current === index
                ? "bg-yellow-400 scale-125 shadow-md"
                : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
