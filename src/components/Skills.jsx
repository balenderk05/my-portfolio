import React from "react";
import { motion } from "framer-motion";

const skills = [
  "Node.js",
  "Express.js",
  "MongoDB",
  "JavaScript",
  "React.js",
  "HTML5",
  "CSS3",
  "Git",
  "Tailwind CSS",
  "Core Java",
];

export default function Skills() {
  return (
    <section
      id="skills"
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
            Skills
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((s) => (
              <span
                key={s}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-lg text-gray-800 dark:text-gray-200 shadow-sm"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
