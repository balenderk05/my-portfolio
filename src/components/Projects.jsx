import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Projects() {
  const scrollRef = useRef(null);
  const [expandedIndex, setExpandedIndex] = useState(null);

  const projects = [
    {
      title: "Learning Management System",
      desc: "Developed a secure, role-based application with user authentication (instructor/student), course management (create, update, delete with video content), dynamic search, and Stripe payment integration. Built a responsive frontend using React.js and Tailwind CSS for a seamless user experience across all devices.",
      live: "https://lms-hs0w.onrender.com/",
    },
    {
      title: "Video Streaming Platform",
      desc: "Custom React video player with multi-resolution streaming, fullscreen support, and watchlist feature.",
      live: "#",
    },
    {
      title: "Inventory Management System",
      desc: "Professional MERN app for managing products, suppliers, and sales data with barcode scanning and notifications.",
      live: "#",
    },
    {
      title: "Chat Application",
      desc: "Real-time MERN chat app with private/group chat, authentication, and message history.",
      live: "https://chat-app-frontend-znat.onrender.com/",
    },
  ];

  const scrollLeft = () =>
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  const scrollRight = () =>
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  const toggleExpand = (i) => setExpandedIndex(expandedIndex === i ? null : i);

  return (
    <section
      id="projects"
      className="relative w-full mt-12 px-4 sm:px-6 lg:px-12"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6 text-center">
        Projects
      </h2>

      {/* Scroll Buttons - Hidden on Mobile */}
      <button
        onClick={scrollLeft}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-600 hover:bg-teal-700 text-white p-3 rounded-full shadow-md z-20 hidden md:block"
      >
        <FaChevronLeft />
      </button>

      <button
        onClick={scrollRight}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-600 hover:bg-teal-700 text-white p-3 rounded-full shadow-md z-20 hidden md:block"
      >
        <FaChevronRight />
      </button>

      {/* Cards Section */}
      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth hide-scrollbar pb-4"
      >
        {projects.map((p, i) => (
          <motion.div
            key={i}
            layout
            className="flex-shrink-0 w-[85%] sm:w-72 md:w-80 bg-gray-900 border border-gray-700 rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">
              {p.title}
            </h3>

            <p
              className={`text-gray-400 text-sm sm:text-base leading-relaxed ${
                expandedIndex === i ? "" : "line-clamp-3"
              }`}
            >
              {p.desc}
            </p>

            <button
              onClick={() => toggleExpand(i)}
              className="text-sm text-blue-400 mt-2 font-medium hover:underline"
            >
              {expandedIndex === i ? "Show less" : "Read more"}
            </button>

            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-3 text-indigo-400 font-semibold hover:underline"
            >
              Live →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
