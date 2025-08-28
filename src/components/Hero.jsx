import { motion } from "framer-motion";
import ProfilePic from "../assets/sonali.jpg"; // keep your picture in src/assets/

export default function Hero() {
  return (
    <section
      className="flex flex-col-reverse md:flex-row items-center justify-between min-h-screen bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-500 px-6 md:px-16 py-12 md:py-0"
      aria-label="Hero Section"
    >
      {/* Text Content */}
      <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Sonali Kumari
        </motion.h1>

        <motion.p
          className="mt-4 text-lg sm:text-xl md:text-2xl text-white max-w-xl mx-auto md:mx-0 drop-shadow-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          MERN Stack Developer | React & Node.js Enthusiast | Building Modern Web Applications with Clean & Maintainable Code
        </motion.p>

        <motion.div
          className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <a
            href="mailto:sonaliraj64846@gmail.com?subject=Job%20Opportunity&body=Hello%20Sonali,"
            className="px-8 py-3 bg-white text-purple-700 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition-transform transform hover:scale-105"
          >
            Contact Me
          </a>

          <div className="flex gap-6 text-white text-xl justify-center md:justify-start mt-4 sm:mt-0">
            <a
              href="https://github.com/sonali-sah"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sonali-kumari-385bab271/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>

      {/* Profile Picture */}
      <motion.div
        className="md:w-1/2 flex justify-center md:justify-end"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <img
          src={ProfilePic}
          alt="Sonali Kumari - MERN Stack Developer"
          className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full object-cover border-4 border-white shadow-xl"
        />
      </motion.div>
    </section>
  );
}
