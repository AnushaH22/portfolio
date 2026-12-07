"use client";

import { motion, useReducedMotion } from "framer-motion";

const skills = [
  {
    category: "Languages",
    items: ["Python", "C++", "C", "Kotlin", "SQL"],
  },
  {
    category: "Software Engineering",
    items: ["REST APIs", "OOP", "DSA"],
  },
  {
    category: "Systems & Automation",
    items: ["Linux", "Automation", "JSON"],
  },
  {
    category: "AI / ML",
    items: ["PyTorch", "OpenCV", "Scikit-learn", "Computer Vision"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Google Colab"],
  },
];

export default function Toolbox() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="toolbox" className="page-section toolbox-section">
      <div className="section-container">
        <div className="section-intro">
          <h2 className="section-heading">
            toolbox<span className="heading-period">.</span>
          </h2>
        </div>

        <div className="skills-list">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              className="skill-row"
              initial={reduceMotion ? false : {
                opacity: 0,
                y: 20,
              }}
              whileInView={reduceMotion ? undefined : {
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
            >
              <div className="skill-category">
                {skill.category}
              </div>

              <div className="skill-items">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="skill-pill"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
