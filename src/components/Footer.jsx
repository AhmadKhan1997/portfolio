import { AnimatePresence, motion } from "framer-motion";
import { useGame } from "../context/GameContext.jsx";
import RunnerGame from "./RunnerGame.jsx";

function Footer() {
  const { isGameOpen, closeGame } = useGame();

  return (
    <footer id="footer" className="border-t border-slate-200 dark:border-slate-800">
      <AnimatePresence>
        {isGameOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden bg-slate-100 dark:bg-slate-900"
          >
            <div className="px-8 md:px-20 py-10">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Lets play a game
                </h3>
                <button
                  onClick={closeGame}
                  className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                >
                  Close
                </button>
              </div>
              <RunnerGame />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="px-8 md:px-20 py-6 text-center text-slate-400 dark:text-slate-500 text-sm">
        © {new Date().getFullYear()} Muhammad Ahmad Khan. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;