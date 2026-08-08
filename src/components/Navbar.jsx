import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle.jsx";

function Navbar() {
  const links = ["About", "Experience", "Projects", "Contact"];

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full flex justify-between items-center px-8 py-4 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md z-50 border-b border-slate-200 dark:border-slate-800"
    >
      <span className="text-lg font-semibold text-blue-600 dark:text-blue-400">
        AK
      </span>

      <ul className="flex gap-6">
        {links.map((link) => {
          return (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-sm text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-300"
              >
                {link}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center gap-4">
        <span className="hidden md:flex items-center gap-1 text-xs text-slate-500 dark:text-slate-500 border border-slate-300 dark:border-slate-700 rounded-md px-2 py-1">
          <kbd className="font-sans">⌘</kbd>
          <kbd className="font-sans">K</kbd>
        </span>
        <ThemeToggle />
      </div>
    </motion.nav>
  );
}

export default Navbar;