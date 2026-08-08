import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { heroData } from "../data/content.js";

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = heroData.roles[roleIndex];
    let timeout;

    if (!isDeleting && displayText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }, 80);
    } else if (!isDeleting && displayText.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1200);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      }, 40);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      if (roleIndex === heroData.roles.length - 1) {
        setRoleIndex(0);
      } else {
        setRoleIndex(roleIndex + 1);
      }
    }

    return () => {
      clearTimeout(timeout);
    };
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col md:flex-row items-center justify-between gap-12 px-8 md:px-20"
    >
      <div className="flex flex-col items-start">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-blue-600 dark:text-blue-400 text-lg mb-2"
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4"
        >
          {heroData.name}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-2xl md:text-3xl text-slate-600 dark:text-slate-300 h-10"
        >
          {displayText}
          <span className="animate-pulse">|</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-slate-500 dark:text-slate-400 mt-4 max-w-xl"
        >
          {heroData.tagline}
        </motion.p>

        <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            href="/cv.pdf"
            download="Muhammad_Ahmad_Khan_CV.pdf"
            className="mt-8 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-medium transition-colors duration-300 inline-flex items-center gap-2"
            >
            Download CV
        </motion.a>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative shrink-0"
      >
        <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-2xl" />
        <img
          src="/profile.jpg"
          alt="Muhammad Ahmad Khan"
          className="relative w-48 h-48 md:w-64 md:h-64 object-cover rounded-full border-4 border-blue-500/40"
        />
      </motion.div>
    </section>
  );
}

export default Hero;