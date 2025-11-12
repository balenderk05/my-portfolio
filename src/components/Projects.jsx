import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  {
    title: "Learning Management System",
    desc: "Developed a secure, role-based application with user authentication (instructor/student), course management (create, update, delete with video content), dynamic search, and Stripe payment integration. Built a responsive frontend using React.js and Tailwind CSS.",
    live: "https://lms-hs0w.onrender.com/",
  },
  {
    title: "Video Streaming Platform",
    desc: "Custom video player with adaptive multi-resolution streaming, watchlist, and fullscreen support using React, Node.js, and MongoDB.",
    live: "#",
  },
  {
    title: "Inventory Management System",
    desc: "Professional MERN app for managing products, suppliers, and stock levels with barcode scanning, notification alerts, and role-based dashboards.",
    live: "#",
  },
  {
    title: "Chat Application",
    desc: "Real-time chat app using Socket.io and MERN stack supporting multiple chat rooms, user authentication, and message persistence.",
    live: "#",
  },
  {
    title: "Portfolio Website",
    desc: "Modern, responsive developer portfolio with dark mode, smooth scroll, and professional layout built using React and Tailwind CSS.",
    live: "#",
  },
];

export default function Projects() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const scrollRef = useRef(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="projects"
      className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative">
        <h2 className="text-2xl md:text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6 text-center">
          Projects
        </h2>

        {/* Scroll Buttons */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-gray-600 text-white p-2 rounded-full shadow-md hover:bg-teal-700 transition z-10"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-600 text-white p-2 rounded-full shadow-md hover:bg-teal-700 transition z-10"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Horizontal Scroll Container */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-scroll scroll-smooth snap-x snap-mandatory px-2 pb-2 hide-scrollbar no-scrollbar"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              overflowY: "hidden",
            }}
          >
            {projects.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                className="flex-shrink-0 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 snap-start"
              >
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
                  {p.title}
                </h3>

                <p
                  className={`text-gray-600 dark:text-gray-300 text-sm leading-relaxed ${
                    expandedIndex === i ? "" : "line-clamp-3"
                  }`}
                >
                  {p.desc}
                </p>

                <button
                  onClick={() => toggleExpand(i)}
                  className="text-sm text-blue-600 dark:text-blue-400 mt-2 font-medium hover:underline"
                >
                  {expandedIndex === i ? "Show less" : "Read more"}
                </button>

                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-4 text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
                >
                  Live →
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
