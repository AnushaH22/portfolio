"use client";

import { motion, useReducedMotion } from "framer-motion";

const projects = [
  {
    title: "ThingsBoard Automation from Live Telemetry",
    description:
      "Built an automation workflow around live industrial telemetry, processing sensor data and triggering actions based on configurable conditions and thresholds.",
  },
  {
    title: "Lung Cancer Detection using Multimodal Data",
    description:
      "Built a multimodal prediction system combining medical imaging and clinical datasets, using CNN-based image models and neural network pipelines for structured clinical data, achieving 97.67% prediction accuracy.",
  },
  {
    title: "Deforestation Detection using Aerial Images",
    description:
      "Implemented image segmentation models using ResUNet and DeepLabV3+, applying preprocessing and feature engineering techniques to improve model performance and achieving 84% accuracy.",
  },
];

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="page-section projects-section">
      <div className="section-container">
        <div className="section-intro">
          <h2 className="section-heading">
            projects<span className="heading-period">.</span>
          </h2>
        </div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className="project-item"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
              }}
            >
              <div className="project-copy">
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

