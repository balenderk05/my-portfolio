// import React from "react";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import About from "./components/About";
// import Skills from "./components/Skills";
// import Projects from "./components/Projects";
// import Contact from "./components/Contact";
// import Footer from "./components/Footer";
// import { ThemeProvider } from "./context/ThemeContext";

// const App = () => {
//   return (
//     <ThemeProvider>
//       <div className="bg-white dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
//         <Navbar />
//         <Hero />
//         <About />
//         <Skills />
//         <Projects />
//         <Contact />
//         <Footer />
//       </div>
//     </ThemeProvider>
//   );
// };

// export default App;

import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
// import Experience from "./components/Experience";
import useDarkMode from "./hooks/useDarkMode";

export default function App() {
  // useDarkMode returns current value and setter
  const [isDark, setIsDark] = useDarkMode();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Navbar receives state and setter */}
      <Navbar isDark={isDark} setIsDark={setIsDark} />

      {/* spacing for fixed navbar */}
      <main className="pt-20">
        <Hero />
        <About />
        {/* <Experience /> */}
        <Skills />
        <Projects />
        <Contact />
      </main>

      <footer className="py-6 text-center text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
        © {new Date().getFullYear()} Balender Kumar — Built with React &
        Tailwind
      </footer>
    </div>
  );
}
