// import React from "react";

// const projects = [
//   {
//     title: "Music Player App",
//     desc: "A modern music player built using React and Tailwind, inspired by JioSaavn.",
//     link: "#",
//   },
//   {
//     title: "Video Streaming Platform",
//     desc: "A React-based video player with resolution control, watchlist, and full-screen mode.",
//     link: "#",
//   },
//   {
//     title: "Inventory Management System",
//     desc: "Full-stack app using MERN stack with notifications, QR scan, and reports.",
//     link: "#",
//   },
// ];

// const Projects = () => {
//   return (
//     <section
//       id="projects"
//       className="py-16 bg-white dark:bg-gray-900 text-center transition-colors duration-300"
//     >
//       <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-8">
//         Projects
//       </h2>

//       <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
//         {projects.map((p) => (
//           <div
//             key={p.title}
//             className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-md p-6 hover:shadow-lg hover:-translate-y-1 transition-all"
//           >
//             <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-100">
//               {p.title}
//             </h3>
//             <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
//               {p.desc}
//             </p>
//             <a
//               href={p.link}
//               className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
//             >
//               View Project →
//             </a>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Projects;

import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Music Player App",
    desc: "Modern music player with queue, lyrics panel, and offline downloads.",
    github: "#",
    live: "#",
  },
  {
    title: "Video Streaming Platform",
    desc: "Custom video player with multi-resolution streaming and watchlist.",
    github: "#",
    live: "#",
  },
  {
    title: "Inventory Management System",
    desc: "MERN app for stock management with QR scanning & notifications.",
    github: "#",
    live: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6 text-center">
            Projects
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <article
                key={p.title}
                className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm hover:shadow-md transition transform hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                  {p.title}
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300 leading-relaxed">
                  {p.desc}
                </p>
                <div className="mt-4 flex gap-3">
                  <a
                    href={p.live}
                    className="text-indigo-600 dark:text-indigo-400 font-medium"
                  >
                    Live →
                  </a>
                  <a
                    href={p.github}
                    className="text-gray-600 dark:text-gray-300"
                  >
                    Code
                  </a>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
