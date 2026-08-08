import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { experienceData } from "../data/content.js";

function Experience() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.4"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="px-8 md:px-20 py-24">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-16">
        Experience
      </h2>

      <div ref={containerRef} className="relative">
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-[7px] top-0 w-[2px] bg-blue-500 origin-top"
        />

        <div className="flex flex-col gap-24">
          {experienceData.map((job) => {
            return <TimelinePoint key={job.id} job={job} />;
          })}
        </div>
      </div>
    </section>
  );
}

function TimelinePoint({ job }) {
  const pointRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: pointRef,
    offset: ["start 0.75", "start 0.5"],
  });

  const dotScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const dotOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.3, 1], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.3, 1], [20, 0]);

  return (
    <div ref={pointRef} className="relative pl-10">
      <motion.div
        style={{ scale: dotScale, opacity: dotOpacity }}
        className="absolute left-0 top-1 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]"
      />

      <motion.div style={{ opacity: textOpacity, y: textY }}>
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
          {job.role} — {job.company}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
          {job.duration}
        </p>
        <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1">
          {job.points.map((point, pointIndex) => {
            return <li key={pointIndex}>{point}</li>;
          })}
        </ul>
      </motion.div>
    </div>
  );
}

export default Experience;