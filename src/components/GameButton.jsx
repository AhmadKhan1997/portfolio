import { motion } from "framer-motion";
import { MdSportsEsports } from "react-icons/md";
import { useGame } from "../context/GameContext.jsx";

function GameButton() {
  const { openGame } = useGame();

  function handleClick() {
    openGame();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const footerSection = document.getElementById("footer");
        if (footerSection) {
          footerSection.scrollIntoView({ behavior: "smooth", block: "end" });
        }
      });
    });
  }

  return (
    <motion.button
      onClick={handleClick}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30"
      aria-label="Play a game"
    >
      <MdSportsEsports size={22} />
    </motion.button>
  );
}

export default GameButton;