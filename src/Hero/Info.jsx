import { motion } from "framer-motion";
import { Sparkles } from "lucide-react"; // example icon, you can replace with others

const kitsCards = [
  {
    title: "Introduction",
    description:
      "Born in 2015, Kajal Innovation and Technical Solutions (KITS) is on a mission to seamlessly integrate institutions and industry by leveraging the latest technologies and understanding market demands.",
  },
  {
    title: "Our Evolution",
    description:
      "From introducing computers to the people of India to providing advanced skills to students and professionals, KITS has evolved into a training powerhouse.",
  },
  {
    title: "Techno-Commercial Programs",
    description:
      "Our specially-priced Techno-commercial programs empower students and hobbyists to achieve technological literacy and transform their careers.",
  },
  {
    title: "Comprehensive Education Environment",
    description:
      "We provide a modern education environment customized to diverse audiences—students, professionals, and enterprises alike.",
  },
  {
    title: "Conceptual Learning",
    description:
      "Our approach goes beyond imparting knowledge; it fosters skills and transforms individuals into ready Techno-commercial professionals.",
  },
  {
    title: "Join the KITS Revolution",
    description:
      "Explore our programs and experience the power of innovation and education. Become a part of the KITS revolution.",
  },
];

export default function InfoKITS() {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 py-24 px-6 md:px-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-300/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl"></div>
      </div>

      {/* Section Heading */}
      <motion.div
        className="max-w-3xl mx-auto text-center mb-16"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-black to-purple-900 bg-clip-text text-transparent mb-4">
          Welcome to KITS
        </h1>
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
          Bridging institutions and industry through innovative techno-commercial education.
        </p>
      </motion.div>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {kitsCards.map((card, index) => (
          <motion.div
            key={index}
            className="relative group bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl p-8 border border-gray-200 hover:border-yellow-400 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            {/* Icon */}
            <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-tr from-yellow-400 to-purple-500 text-white rounded-xl shadow-md mb-5 group-hover:scale-110 transition-transform">
              <Sparkles size={24} />
            </div>

            {/* Title */}
            <h2 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-yellow-600 transition-colors">
              {card.title}
            </h2>

            {/* Description */}
            <p className="text-gray-700 text-base leading-relaxed">
              {card.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
