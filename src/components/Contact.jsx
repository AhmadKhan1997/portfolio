import { motion } from "framer-motion";
import { contactData } from "../data/content.js";

function Contact() {
  return (
    <section id="contact" className="px-8 md:px-20 py-24 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-slate-900 dark:text-white mb-4"
      >
        Let's Connect
      </motion.h2>

      <p className="text-slate-600 dark:text-slate-400 mb-8">
        I'm currently looking for new opportunities — feel free to reach out.
      </p>

      <div className="flex justify-center gap-6">
        <a
          href={`mailto:${contactData.email}`}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg text-white transition-colors duration-300"
        >
          Email Me
        </a>
        <a
          href={contactData.github}
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-lg transition-colors duration-300"
        >
          GitHub
        </a>
        <a
          href={contactData.linkedin}
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-lg transition-colors duration-300"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}

export default Contact;