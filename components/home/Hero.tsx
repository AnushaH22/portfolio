
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="intro-section">
      <motion.div
        className="intro-container"
        initial={reduceMotion ? false : { opacity: 0, y: 15 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="intro-copy">
          <p className="intro-eyebrow">
            hello, world! <span>✳</span>
          </p>

          <h1 className="intro-title">i&apos;m anusha hiremath.</h1>

          <p className="intro-role">python specialist · software engineer · ai/ml enthusiast</p>

          <p className="intro-description">
            i&apos;m a computer science graduate who enjoys building
            software, automating workflows and exploring how
            technology can solve real-world problems. currently,
            i&apos;m working as a python specialist at dupont.
          </p>

          <div className="intro-links">
            <a className="intro-primary-link" href="#projects">
              see my projects <ArrowUpRight size={15} />
            </a>
            <a href="#about">about me</a>
            <a href="#contact">get in touch</a>
          </div>
        </div>

        <div className="portrait-placeholder" role="img" aria-label="circular placeholder for a future portrait">
          <span className="portrait-orbit portrait-orbit-outer" />
          <span className="portrait-orbit portrait-orbit-inner" />
          <span className="portrait-placeholder-label">portrait goes here</span>
        </div>
      </motion.div>
    </section>
  );
}
