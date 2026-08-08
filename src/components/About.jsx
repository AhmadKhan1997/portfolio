import { motion } from "framer-motion";
import { aboutData } from "../data/content.js";

function About() {
  return (
    <section id="about" className="px-8 md:px-20 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-slate-900 dark:text-white mb-6"
      >
        About Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed"
      >
        {aboutData.text}
      </motion.p>
    </section>
  );
}

export default About;