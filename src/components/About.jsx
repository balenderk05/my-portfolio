// import React from "react";

// const About = () => {
//   return (
//     <section
//       id="about"
//       className="py-16 bg-gray-50 dark:bg-gray-800 px-4 text-center"
//     >
//       <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
//         About Me
//       </h2>
//       <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//         I'm a passionate <strong>Full Stack MERN Developer</strong> with a deep
//         interest in building responsive, user-friendly web applications. I enjoy
//         working with <strong>React.js, Node.js, Express, MongoDB</strong> and
//         have a good foundation in <strong>Core Java</strong>. I’m always eager
//         to learn, collaborate, and take on new challenges.
//       </p>
//     </section>
//   );
// };

// export default About;

import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">
            About Me
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            I’m a Node.js Backend Developer with a strong focus on building
            scalable, high-performance server-side applications. I have hands-on
            experience in designing RESTful APIs, working with databases, and
            integrating backend services efficiently. Along with backend
            expertise, I also possess a solid understanding of frontend
            technologies like React.js and JavaScript, which helps me build and
            maintain full-stack applications seamlessly. I’m passionate about
            clean code, problem-solving, and continuous learning — always
            exploring new tools and best practices to deliver reliable and
            maintainable software solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
