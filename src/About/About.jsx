import { motion } from "framer-motion";
import {
  Target,
  Award,
  Globe,
  Lightbulb,
  Users,
  Cog,
} from "lucide-react";

const sections = [
  {
    icon: Target,
    title: "OUR MISSION",
    text: "At KITS, our mission is clear — to provide cutting-edge robotics solutions and be at the forefront of technological advancements. Guided by discipline, professionalism, and ethics, our woman-led company is committed to delivering excellence in every aspect of our work.",
  },
  {
    icon: Globe,
    title: "EXPERTISE AND GLOBAL REACH",
    text: "Our smart and skilled team, coupled with extensive experience, has made us masters in the field of robotics. KITS specializes in training, research and development, and services spanning Education, Industry, Finance, Agriculture, and Biomedical Technologies.",
  },
  {
    icon: Award,
    title: "FOUNDER'S VISION",
    text: "Kajal Rajvaidya, our founder and a Master Trainer in robotic technology and applications, has been recognized with numerous awards, including the Best Entrepreneur award from IETE. Our training programs are approved by NSDC and SKILL INDIA, ensuring quality education that aligns with industry standards.",
  },
  {
    icon: Lightbulb,
    title: "INNOVATION HUB",
    text: "At KITS, we stay at the forefront of technology, exploring realms such as AI, ML, DS, machine vision, and NLP. Our commitment to knowledge extends to setting up technology labs in institutions, fostering an environment of continuous learning.",
  },
  {
    icon: Users,
    title: "SOCIAL IMPACT",
    text: "Beyond business, KITS has a social foundation, actively contributing to the community by adopting students educationally. With our vision and consistent efforts, we've proudly nurtured over 1,000 tech-minds for India.",
  },
  {
    icon: Cog,
    title: "INDUSTRIAL AUTOMATION SOLUTIONS",
    text: "In addition to our focus on education, KITS provides industrial automation solutions. Leveraging the power of robotics and IoT, we enhance productivity in industries, driving efficiency and innovation.",
  },
];

export default function About() {
  return (
    <section className="relative bg-gradient-to-b from-indigo-50 via-white to-purple-50 py-20 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-20 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 relative inline-block">
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              KAJAL INNOVATION AND TECHNICAL SOLUTIONS (KITS)
            </span>
            <span className="absolute left-1/2 -bottom-2 w-40 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transform -translate-x-1/2 animate-pulse"></span>
          </h2>
          <p className="mt-8 max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
            Welcome to Kajal Innovation and Technical Solutions (KITS), where
            innovation meets excellence. Established in 2015 by the visionary
            Kajal Rajvaidya, KITS has emerged as a pioneering force in bridging
            the gap between industry and institutions. Today, our influence spans
            across India, USA, Canada, Japan, Dubai, and Singapore.
          </p>
        </motion.div>

        {/* Grid of Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {sections.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative group p-8 rounded-3xl bg-white/40 backdrop-blur-xl shadow-xl border border-transparent hover:border-indigo-500 hover:shadow-2xl transition-all duration-500"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

                <div className="relative flex items-start gap-6">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg group-hover:scale-110 group-hover:shadow-indigo-500/40 transition duration-300">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mt-3 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-xl text-gray-800 font-medium leading-relaxed">
            Thank you for being part of the KITS journey. 🚀 Join us in shaping the
            future through <span className="text-indigo-600 font-semibold">technology</span>,{" "}
            <span className="text-purple-600 font-semibold">innovation</span>, and{" "}
            <span className="text-pink-600 font-semibold">education</span>.
          </p>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
    </section>
  );
}
