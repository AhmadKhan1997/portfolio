import { motion } from "framer-motion";
import { projectsData } from "../data/content.js";

function Projects() {
  return (
    <section id="projects" className="px-8 md:px-20 py-24">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-10">
        My Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectsData.map((project) => {
          return (
            <motion.a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="block p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors duration-300"
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
                {project.title}
              </h3>

              <ul className="text-slate-600 dark:text-slate-400 text-sm space-y-2 mb-4">
                {project.points.map((point, pointIndex) => {
                  return (
                    <li key={pointIndex} className="flex gap-2">
                      <span className="text-blue-500 dark:text-blue-400">›</span>
                      <span>{point}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIndex) => {
                  return (
                    <span
                      key={techIndex}
                      className="text-xs px-3 py-1 bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-full border border-slate-200 dark:border-slate-700"
                    >
                      {tech}
                    </span>
                  );
                })}
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;