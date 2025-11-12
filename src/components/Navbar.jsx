// import React from "react";
// import { Moon, Sun } from "lucide-react";
// import { useTheme } from "../context/ThemeContext";

// const Navbar = () => {
//   const { darkMode, toggleTheme } = useTheme();

//   return (
//     <nav className="fixed top-0 left-0 w-full bg-white dark:bg-gray-900 dark:text-white shadow-md z-50 transition">
//       <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
//         <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
//           Balender Kumar
//         </h1>

//         <ul className="hidden md:flex gap-6 text-gray-700 dark:text-gray-200">
//           <li><a href="#about" className="hover:text-indigo-600 dark:hover:text-indigo-400">About</a></li>
//           <li><a href="#skills" className="hover:text-indigo-600 dark:hover:text-indigo-400">Skills</a></li>
//           <li><a href="#projects" className="hover:text-indigo-600 dark:hover:text-indigo-400">Projects</a></li>
//           <li><a href="#contact" className="hover:text-indigo-600 dark:hover:text-indigo-400">Contact</a></li>
//         </ul>

//         {/* Dark Mode Toggle */}
//         <button
//           onClick={toggleTheme}
//           className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
//         >
//           {darkMode ? <Sun size={20} /> : <Moon size={20} />}
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import { Menu, X, Sun, Moon, Download } from "lucide-react";

export default function Navbar({ isDark, setIsDark }) {
  const [open, setOpen] = useState(false);
  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <a
              href="#home"
              className="text-indigo-600 dark:text-indigo-400 font-bold text-lg"
            >
              Balender Kumar
            </a>
            {/* small tagline visible on md+ */}
            <span className="hidden md:inline text-sm text-gray-500 dark:text-gray-400">
              Full Stack Developer
            </span>
          </div>

          {/* desktop links */}
          <nav className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                className="text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              >
                {l.name}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-3 py-1 border border-indigo-600 rounded text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:border-indigo-400"
            >
              {" "}
              <Download size={16} /> Resume
            </a>
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </nav>

          {/* mobile controls */}
          <div className="md:hidden flex items-center gap-3">
            <a
              href="/resume.pdf"
              download
              className="p-2 rounded bg-gray-100 dark:bg-gray-800"
            >
              {" "}
              <Download size={16} />
            </a>
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded bg-gray-100 dark:bg-gray-800"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded bg-gray-100 dark:bg-gray-800"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu panel */}
      {open && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <div className="px-4 pt-4 pb-6 flex flex-col gap-3 items-start">
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                onClick={() => setOpen(false)}
                className="w-full text-left text-gray-700 dark:text-gray-200 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {l.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
