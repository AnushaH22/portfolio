"use client";

import { motion, useReducedMotion } from "framer-motion";

const experiences = [
  {
    date: "September 2026 – Present",
    company: "DuPont",
    role: "Python Specialist",
    location: "Hyderabad",
    description:
      "Automated invoice and payment voucher processing across several business entities, cutting manual effort from several weeks to about 8–10 hours, with data validation and duplicate prevention.",
    technologies: ["Python", "Outlook", "PDF", "Power BI", "SharePoint", "Excel"],
    highlights: [
      "Built an Outlook email-to-PDF pipeline and a rate-validation tool that checks invoice charges against rate-card data, with exception handling and logging.",
      "Designed Power BI dashboards and KPIs tracking automation successes, failures, and processing performance, with outputs and logs stored in SharePoint.",
      "Built advanced Excel automation for multi-sheet processing, lookups, transformations, and validations on financial data.",
      "Tested corrupted, password-protected, and unsupported files; packaged tools as deployable apps with documentation, SOP-style guides, and user checklists.",
    ],
  },
  {
    date: "January 2026 – May 2026",
    company: "Dvara Health Finance",
    role: "Junior Android Developer",
    description:
      "Worked on production Android application features supporting patient enrollment and screening workflows.",
    technologies: ["Kotlin", "Jetpack Compose", "REST APIs", "Android"],
    highlights: [
      "Built application features using Kotlin and Jetpack Compose.",
      "Integrated REST APIs and worked across application data flows.",
      "Worked on conversational-agent capabilities and guided user workflows.",
      "Collaborated with cross-functional teams on production software.",
    ],
  },
  {
    date: "February 2025 – June 2025",
    company: "NVIDIA",
    role: "Project Intern",
    description:
      "Built Python-based automation tools for Linux V4L2 sensor driver generation, turning a repetitive engineering workflow into a significantly faster process.",
    technologies: ["Python", "Linux", "Automation", "LLMs", "JSON"],
    highlights: [
      "Processed hardware datasheets and converted specifications into structured JSON.",
      "Used LLM-assisted extraction for register maps and configuration generation.",
      "Built CLI-based validation and compilation workflows.",
      "Reduced development turnaround time from weeks to hours.",
    ],
  },
];

export default function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="page-section experience-section">
      <div className="section-container">
        <div className="section-intro">
          <h2 className="section-heading">experience<span className="heading-period">.</span></h2>
        </div>

        <div className="experience-list">
          {experiences.map((experience, index) => (
            <motion.article
              key={experience.company}
              className="experience-item"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <div className="experience-date">
                {experience.date}
              </div>

              <div className="experience-content">

                <p className="experience-company">
                  {experience.company}
                </p>

                {"location" in experience && (
                  <p className="experience-location">{experience.location}</p>
                )}

                <h3>{experience.role}</h3>

                <p className="experience-description">
                  {experience.description}
                </p>

                <div className="experience-tags">
                  {experience.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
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
