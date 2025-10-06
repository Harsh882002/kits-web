import { motion } from "framer-motion";
import { BookOpen, Cpu, Layers, FlaskConical } from "lucide-react";

const images = [
  { src: "/we_do/w1.png", label: "WORKSHOPS & SEMINARS" },
  { src: "/we_do/w2.png", label: "RESEARCH SPACE" },
  { src: "/we_do/w3.png", label: "ROBOTICS COMPETITION" },
  { src: "/we_do/w4.png", label: "WOMEN EMPOWERMENT" },
  { src: "/we_do/w5.png", label: "KITS 32" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

export default function WhatWeDo() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center py-20 px-6 md:px-12">
      <div className="grid md:grid-cols-2 gap-20 max-w-7xl w-full items-center">
        
        {/* Left Side - Modern Image Collage */}
        <motion.div
          className="grid grid-cols-2 gap-6 relative"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {images.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative group rounded-3xl overflow-hidden shadow-xl"
            >
              <img
                src={item.src}
                alt={item.label}
                className="object-contain w-full h-56 md:h-64 lg:h-72 bg-white transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent p-4">
                <p className="text-white text-sm md:text-base font-semibold tracking-wide">
                  {item.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Right Side - Text Content with Modern Cards */}
        <motion.div
          className="flex flex-col justify-center space-y-10"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-snug relative">
            What We Do
            <span className="block mt-2 h-1 w-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></span>
          </h2>

          <div className="space-y-8">
            {[
              {
                icon: BookOpen,
                title: "EDUCATION",
                text: "Kajal Innovation and Technical Solutions (KITS) is one of the trusted brands in education. We are proud to inspire children to build on their natural curiosity by teaching practical STEM concepts.",
              },
              {
                icon: Cpu,
                title: "ROBOTICS COMPETITIONS",
                text: "KITS is mentoring students for international robotics competitions like VEX IQ, WRO, FLL, etc. We have been World Champions in a row for the last 2 years.",
              },
              {
                icon: Layers,
                title: "DESIGN & DEVELOPMENT",
                text: "KITS is a Design & Development Community with 18 successfully running products in the market. We also assist students in transforming their ideas into products.",
              },
              {
                icon: FlaskConical,
                title: "RESEARCH SPACE",
                text: "At KITS, we consistently strive to encourage students in their overall development as entrepreneurs, not just as skilled workers. The research space serves as the platform for this endeavor.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={cardVariants}
                  className="flex items-start gap-5 p-6 rounded-3xl bg-white/70 backdrop-blur-xl shadow-lg border border-gray-200/50 hover:border-indigo-400 hover:shadow-2xl hover:-translate-y-1 transition duration-300"
                >
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-md">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900 tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mt-2 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
