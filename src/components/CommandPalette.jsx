import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const commands = [
  { label: "About", target: "about" },
  { label: "Experience", target: "experience" },
  { label: "Projects", target: "projects" },
  { label: "Contact", target: "contact" },
  { label: "Back to Top", target: "hero" },
];

function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function handleKeyDown(event) {
      const isTrigger = (event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey);

      if (isTrigger) {
        event.preventDefault();
        setIsOpen((previous) => {
          return !previous;
        });
      }

      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
    }
  }, [isOpen]);

  function handleSelect(target) {
    setIsOpen(false);
    const section = document.getElementById(target);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }

  const filteredCommands = [];
  for (const command of commands) {
    if (command.label.toLowerCase().includes(query.toLowerCase())) {
      filteredCommands.push(command);
    }
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-start justify-center pt-32"
          onClick={() => {
            setIsOpen(false);
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => {
              event.stopPropagation();
            }}
            className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl overflow-hidden"
          >
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
              }}
              placeholder="Type a section name or jump to..."
              className="w-full px-5 py-4 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none border-b border-slate-200 dark:border-slate-800"
            />

            <div className="max-h-72 overflow-y-auto">
              {filteredCommands.length === 0 ? (
                <p className="px-5 py-4 text-slate-400 dark:text-slate-500 text-sm">
                  No matches found.
                </p>
              ) : (
                filteredCommands.map((command) => {
                  return (
                    <button
                      key={command.target}
                      onClick={() => {
                        handleSelect(command.target);
                      }}
                      className="w-full text-left px-5 py-3 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors duration-150"
                    >
                      {command.label}
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-5 py-2 text-xs text-slate-400 dark:text-slate-600 border-t border-slate-200 dark:border-slate-800">
              Press Esc to close
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default CommandPalette;