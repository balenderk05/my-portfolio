// import React from "react";
// import {
//   Mail,
//   Phone,
//   MapPin,
//   Linkedin,
//   Github,
//   Globe,
//   Download,
// } from "lucide-react";

// const Contact = () => {
//   return (
//     <section
//       id="contact"
//       className="py-16 bg-gray-50 dark:bg-gray-900 text-center transition-colors duration-300"
//     >
//       <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-8">
//         Professional Information
//       </h2>

//       <div className="max-w-5xl mx-auto grid sm:grid-cols-2 gap-8 text-left bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-8 border border-gray-200 dark:border-gray-700 transition">
//         {/* Personal Info */}
//         <div>
//           <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
//             Personal Details
//           </h3>
//           <ul className="space-y-3 text-gray-700 dark:text-gray-300">
//             <li className="flex items-center gap-2">
//               <Mail className="text-indigo-600 dark:text-indigo-400" size={20} />
//               <span>
//                 Email: <strong>balender.math2000@gmail.com</strong>
//               </span>
//             </li>
//             <li className="flex items-center gap-2">
//               <Phone className="text-indigo-600 dark:text-indigo-400" size={20} />
//               <span>
//                 Phone: <strong>+91 75230 28922</strong>
//               </span>
//             </li>
//             <li className="flex items-center gap-2">
//               <MapPin className="text-indigo-600 dark:text-indigo-400" size={20} />
//               <span>
//                 Location: <strong>Haryana, India</strong>
//               </span>
//             </li>
//           </ul>
//         </div>

//         {/* Education and Experience */}
//         <div>
//           <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
//             Education & Experience
//           </h3>
//           <ul className="space-y-3 text-gray-700 dark:text-gray-300">
//             <li>
//               <strong>B.Tech in Computer Science</strong>
//               <p className="text-sm text-gray-600 dark:text-gray-400">
//                 Dr. APJ Abdul Kalam Technical University, Lucknow (2022)
//               </p>
//             </li>
//             <li>
//               <strong>Full Stack MERN Developer</strong>
//               <p className="text-sm text-gray-600 dark:text-gray-400">
//                 Building scalable web apps using React, Node, Express, MongoDB.
//               </p>
//             </li>
//             <li>
//               <strong>1 Year Project Experience</strong>
//               <p className="text-sm text-gray-600 dark:text-gray-400">
//                 Developed music & video player apps, admin dashboards, and inventory systems.
//               </p>
//             </li>
//           </ul>
//         </div>
//       </div>

//       {/* Social Links */}
//       <div className="mt-10 flex flex-wrap justify-center gap-6">
//         <a
//           href="https://linkedin.com/in/balender-kumar-a93443215"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline"
//         >
//           <Linkedin /> LinkedIn
//         </a>
//         <a
//           href="https://github.com/balender"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline"
//         >
//           <Github /> GitHub
//         </a>
//         <a
//           href="https://balenderportfolio.vercel.app"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline"
//         >
//           <Globe /> Portfolio
//         </a>
//       </div>

//       {/* Resume Download Button */}
//       <div className="mt-8">
//         <a
//           href="/resume.pdf"
//           download="Balender_Kumar_Resume.pdf"
//           className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl transition-all shadow-md"
//         >
//           <Download size={20} /> Download Resume
//         </a>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Globe,
  Download,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6 text-center">
            Professional Information
          </h2>

          <div className="grid sm:grid-cols-2 gap-8 bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-3">
                Personal Details
              </h3>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-center gap-2">
                  <Mail className="text-indigo-600 dark:text-indigo-400" />{" "}
                  <span>
                    Email: <strong>balender.math2000@gmail.com</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="text-indigo-600 dark:text-indigo-400" />{" "}
                  <span>
                    Phone: <strong>+91 75230 28922</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="text-indigo-600 dark:text-indigo-400" />{" "}
                  <span>
                    Location: <strong>Haryana, India</strong>
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-3">
                Education & Experience
              </h3>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li>
                  <strong>B.Tech in Computer Science</strong>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Dr. APJ Abdul Kalam Technical University, Lucknow (2022)
                  </p>
                </li>
                <li>
                  <strong>Full Stack MERN Developer</strong>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Building scalable web apps using React, Node, Express,
                    MongoDB.
                  </p>
                </li>
                <li>
                  <strong>1 Year Project Experience</strong>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Developed music & video player apps, admin dashboards,
                    inventory systems.
                  </p>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="https://linkedin.com/in/balender-kumar-a93443215"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <Linkedin /> LinkedIn
            </a>
            <a
              href="https://github.com/balender"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <Github /> GitHub
            </a>
            <a
              href="https://balenderportfolio.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <Globe /> Portfolio
            </a>
          </div>

          
        </motion.div>
      </div>
    </section>
  );
}
