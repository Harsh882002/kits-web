import React from 'react';
import { motion } from 'framer-motion';

export default function TrainingPage() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <div className="bg-gradient-to-b from-indigo-50 via-white to-indigo-50 min-h-screen py-16 px-6 lg:px-24">
      <div className="max-w-4xl mx-auto space-y-16">

        <motion.h1 
          className="text-5xl font-bold text-center text-indigo-900 mb-12 border-b-4 border-indigo-600 pb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          TRAINING PROGRAMS
        </motion.h1>

        {[
          {
            title: "Empowering Futures, Shaping Industries",
            content: "At Kajal Innovation and Technical Solutions (KITS), we stand as pioneers in providing unparalleled training in the dynamic field of Robotics. In an era where Robotics has become indispensable for every industry, cultivating intelligent minds equipped with wisdom has never been more crucial."
          },
          {
            title: "Unraveling the Potential of AI and Vision-Based Technologies",
            content: "In an ever-evolving technological landscape, KITS brings a wealth of experience and expertise to the table. We understand the transformative power of AI and Vision-based technologies, enhancing the capabilities of every robotic machine."
          },
          {
            title: "Educational Robotics: Nurturing Tomorrow's Innovators",
            content: "Recognizing that students are the future of hi-tech industries, KITS embraces educational robotics as an excellent training avenue. We empower students with the skills and knowledge necessary to thrive in the fast-paced world of robotics."
          },
          {
            title: "Corporate Training for Industrial Excellence",
            content: "Our corporate training sessions extend beyond academic settings. KITS plays a vital role in upskilling industry professionals, ensuring that the staff is well-versed in the operation of industrial machineries."
          },
          {
            title: "Knowledge: A Powerful Tool for Safety and Productivity",
            content: "At KITS, we firmly believe that half-knowledge is dangerous, especially when dealing with sophisticated machinery. Our emphasis on learning before operation not only enhances productivity but also ensures the safety and expertise needed to handle complex machines."
          },
          {
            title: "Your Trusted Resource for Robotics Training",
            content: "Choose KITS as your go-to resource for robotics education. We are dedicated to shaping not only careers but also the future of industries through comprehensive training and unwavering commitment to excellence.",
            center: true
          }
        ].map((section, index) => (
          <motion.section
            key={index}
            className={`${section.center ? 'text-center' : 'space-y-6'}`}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl font-semibold text-gray-800 mb-2">{section.title}</h2>
            <p className="text-gray-700 text-lg leading-relaxed">{section.content}</p>
          </motion.section>
        ))}

      </div>
    </div>
  );
}
