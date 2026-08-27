"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    year: "2026",
    company: "Dvara Health Finance",
    role: "Junior Android Developer",
    description:
      "Developed and maintained production application features supporting patient enrollment and screening workflows.",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "REST APIs",
      "Android",
    ],
    highlights: [
      "Built scalable UI and business logic using Kotlin and Jetpack Compose.",
      "Integrated REST APIs and optimized application data flow across modules.",
      "Enhanced user experience through conversational-agent capabilities and guided workflows.",
      "Collaborated with cross-functional teams to deliver production-ready software.",
    ],
  },
  {
    year: "2025",
    company: "NVIDIA",
    role: "Project Intern",
    description:
      "Built Python-based automation tools for Linux V4L2 sensor driver generation, reducing repetitive engineering effort.",
    technologies: [
      "Python",
      "Linux",
      "Automation",
      "LLMs",
      "JSON",
    ],
    highlights: [
      "Processed hardware datasheets and converted specifications into structured JSON.",
      "Applied LLM-assisted extraction for register map and configuration generation.",
      "Designed CLI-driven validation and compilation workflows.",
      "Reduced development turnaround time from weeks to hours.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="experience-section">
      <div className="experience-container">
        <div className="experience-heading">
          <p className="section-label">02 / EXPERIENCE</p>

          <h2>
            Where I&apos;ve
            <br />
            <span>been building.</span>
          </h2>
        </div>

        <div className="experience-list">
          {experiences.map((experience, index) => (
            <motion.article
              key={experience.company}
              className="experience-item"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <div className="experience-year">
                <span>{experience.year}</span>
              </div>

              <div className="experience-content">
                <p className="experience-company">
                  {experience.company}
                </p>

                <h3>{experience.role}</h3>

                <p className="experience-description">
                  {experience.description}
                </p>

                <div className="experience-tags">
                  {experience.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="experience-highlights">
                  {experience.highlights.map((highlight) => (
                    <p key={highlight}>
                      <span>→</span>
                      {highlight}
                    </p>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}