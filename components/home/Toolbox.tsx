"use client";

import { motion } from "framer-motion";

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
  return (
    <section id="toolbox" className="toolbox-section">
      <div className="toolbox-container">
        <div className="toolbox-heading">
          <p className="section-label">01 / TOOLBOX</p>

          <h2>
            Things I like
            <br />
            <span>working with.</span>
          </h2>

          <p className="toolbox-intro">
            The languages, tools, and systems I reach for when I&apos;m
            turning an idea into something that actually works.
          </p>
        </div>

        <div className="skills-list">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              className="skill-row"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="skill-category">
                <span>0{index + 1}</span>
                {skill.category}
              </div>

              <div className="skill-items">
                {skill.items.map((item) => (
                  <span key={item} className="skill-pill">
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