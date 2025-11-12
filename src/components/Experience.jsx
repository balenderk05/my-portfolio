// import React from "react";
// import { Briefcase, Code, Calendar, ExternalLink } from "lucide-react";

// const experiences = [
//   {
//     title: "Full Stack MERN Developer",
//     company: "Freelance / Personal Projects",
//     duration: "Jan 2023 – Present",
//     tech: ["React", "Node.js", "Express", "MongoDB"],
//     description:
//       "Developed full-stack applications including a Music Player, Video Streaming Platform, and Admin Dashboard. Focused on scalable architecture, RESTful APIs, and reusable UI components.",
//   },
//   {
//     title: "Frontend Developer (Intern)",
//     company: "TechSoft Solutions",
//     duration: "May 2022 – Dec 2022",
//     tech: ["React", "Tailwind CSS", "Axios", "Firebase"],
//     description:
//       "Worked on creating responsive web dashboards and interactive UI components. Improved performance and accessibility using optimized React patterns.",
//   },
// ];

// const projects = [
//   {
//     name: "🎵 Music Player App",
//     role: "Full Stack Developer",
//     tech: ["React", "Node", "Express", "MongoDB"],
//     description:
//       "Built a modern JioSaavn-style music player with play/pause, next/previous, favorites, and download features. Implemented dynamic routing, playlists, and a dark mode.",
//     link: "https://github.com/balender/music-player",
//   },
//   {
//     name: "📺 Video Streaming App",
//     role: "MERN Developer",
//     tech: ["React", "Node", "Express", "Cloudinary"],
//     description:
//       "Developed a responsive YouTube-style video platform supporting multi-resolution streaming, fullscreen playback, and offline download features.",
//     link: "https://github.com/balender/video-streaming-app",
//   },
//   {
//     name: "🧾 Inventory Management System",
//     role: "Full Stack Developer",
//     tech: ["React", "Node", "Express", "MongoDB"],
//     description:
//       "Created a complete admin dashboard with QR-based product tracking, low-stock notifications, and sales analytics charts.",
//     link: "https://github.com/balender/inventory-system",
//   },
// ];

// const Experience = () => {
//   return (
//     <section
//       id="experience"
//       className="py-16 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 px-6"
//     >
//       <div className="max-w-5xl mx-auto">
//         {/* Section Title */}
//         <h2 className="text-3xl font-bold text-center mb-10 bg-gradient-to-r from-teal-500 to-blue-500 bg-clip-text text-transparent">
//           Experience & Projects
//         </h2>

//         {/* Experience Section */}
//         <div className="space-y-10">
//           {experiences.map((exp, index) => (
//             <div
//               key={index}
//               className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition"
//             >
//               <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-3">
//                 <h3 className="text-xl font-semibold flex items-center gap-2">
//                   <Briefcase className="text-teal-500" size={20} />
//                   {exp.title}
//                 </h3>
//                 <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
//                   <Calendar size={16} /> {exp.duration}
//                 </span>
//               </div>
//               <p className="text-gray-700 dark:text-gray-300">
//                 <strong>{exp.company}</strong>
//               </p>
//               <p className="mt-2 text-gray-600 dark:text-gray-400">
//                 {exp.description}
//               </p>
//               <div className="mt-3 flex flex-wrap gap-2">
//                 {exp.tech.map((t, i) => (
//                   <span
//                     key={i}
//                     className="text-sm px-3 py-1 bg-teal-100 dark:bg-teal-800 text-teal-700 dark:text-teal-300 rounded-full"
//                   >
//                     {t}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Projects Section */}
//         <h3 className="text-2xl font-semibold mt-16 mb-8 text-center">
//           Featured Projects
//         </h3>
//         <div className="grid sm:grid-cols-2 gap-8">
//           {projects.map((proj, index) => (
//             <div
//               key={index}
//               className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition"
//             >
//               <h4 className="text-lg font-semibold flex items-center gap-2">
//                 <Code className="text-blue-500" size={18} /> {proj.name}
//               </h4>
//               <p className="mt-2 text-gray-600 dark:text-gray-400">
//                 <strong>Role:</strong> {proj.role}
//               </p>
//               <p className="mt-1 text-gray-600 dark:text-gray-400">
//                 {proj.description}
//               </p>
//               <div className="mt-3 flex flex-wrap gap-2">
//                 {proj.tech.map((tech, i) => (
//                   <span
//                     key={i}
//                     className="text-sm px-3 py-1 bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300 rounded-full"
//                   >
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//               {proj.link && (
//                 <a
//                   href={proj.link}
//                   target="_blank"
//                   className="flex items-center gap-2 mt-4 text-teal-600 dark:text-teal-400 hover:underline"
//                 >
//                   <ExternalLink size={16} /> View Project
//                 </a>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Experience;
