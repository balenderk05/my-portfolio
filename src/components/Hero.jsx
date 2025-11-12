// import React from "react";
// import profile from "../assets/profile.jpg";
// import { Download } from "lucide-react";

// const Hero = () => {
//   return (
//     <section
//       className="pt-24 pb-16 bg-gray-50 dark:bg-gray-800 text-center px-4"
//       id="home"
//     >
//       <img
//         src={profile}
//         alt="Profile"
//         className="w-28 h-28 md:w-36 md:h-36 rounded-full mx-auto mb-4 border-4 border-indigo-600 shadow-lg"
//       />
//       <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
//         Hi, I'm{" "}
//         <span className="text-indigo-600 dark:text-indigo-400">
//           Balender Kumar
//         </span>
//       </h1>
//       <p className="mt-3 text-base md:text-lg text-gray-600 dark:text-gray-300">
//         Full Stack MERN Developer | React Enthusiast | Problem Solver
//       </p>
//       <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
//         <a
//           href="#contact"
//           className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
//         >
//           Contact Info
//         </a>
//         <a
//           href="/resume.pdf"
//           download="Balender_Kumar_Resume.pdf"
//           className="flex items-center justify-center gap-2 border border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 px-6 py-2 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900 transition"
//         >
//           <Download size={18} /> Download Resume
//         </a>
//       </div>

//     </section>
//   );
// };

// export default Hero;

import React from "react";
import profile from "../assets/profile.jpg";
import { Download } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-24 pb-12 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto text-center px-4">
        {/* animated container using framer-motion */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src={profile}
            alt="Balender"
            className="w-28 h-28 md:w-36 md:h-36 rounded-full mx-auto mb-4 border-4 border-indigo-600 shadow-lg"
          />
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Hi, I'm{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
              Balender Kumar
            </span>
          </h1>
          <p className="mt-3 text-base md:text-lg text-gray-600 dark:text-gray-300">
            Backend Developer (Node js) || Full Stack Developer (MERN) || Problem
            Solver
          </p>

          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <a
              href="#contact"
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Contact Info
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 border border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 px-6 py-2 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900 transition"
            >
              <Download size={18} /> Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
