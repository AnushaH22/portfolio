"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Terminal,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-background" />

      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
        >
          <div className="hero-eyebrow">
            <span className="status-dot" />

            SOFTWARE ENGINEER · AI / ML · AUTOMATION
          </div>

        <h1 className="hero-title">
                            Hi, I&apos;m
            <br />
            <span>Anusha.</span>
          </h1>

          <p className="hero-description">
            I like turning curious ideas into things that
            actually work.
          </p>

          <div className="hero-actions">
            <a
              href="/projects"
              className="hero-button primary"
            >
              Explore my work

              <ArrowUpRight size={17} />
            </a>

            <a
              href="/about"
              className="hero-button secondary"
            >
              About me
            </a>
          </div>
        </motion.div>

        <motion.div
          className="terminal-card"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.2,
            ease: "easeOut",
          }}
        >
          <div className="terminal-header">
            <div className="terminal-dots">
              <span />
              <span />
              <span />
            </div>

            <div className="terminal-title">
              <Terminal size={13} />

              anusha@localhost ~
            </div>

            <div className="terminal-spacer" />
          </div>

          <div className="terminal-body">
            <p>
              <span className="terminal-accent">
                $
              </span>{" "}
              ./anusha.exe
            </p>

            <br />

            <p className="terminal-output">
              name&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Anusha
            </p>

            <p className="terminal-output">
              role&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Software
              Engineer
            </p>

            <p className="terminal-output">
              focus&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; AI/ML ·
              Automation · CV
            </p>

            <p className="terminal-output">
              status&nbsp;&nbsp;&nbsp;&nbsp;{" "}
              <span className="terminal-accent">
                building things that matter
              </span>
            </p>

            <br />

            <p>
              <span className="terminal-accent">
                $
              </span>{" "}
              cat interests.txt
            </p>

            <div className="terminal-output skills-output">
              <span>photography</span>

              <span>painting</span>

              <span>AI experiments</span>

              <span>coffee</span>

              <span>questionable ideas</span>
            </div>

            <br />

            <p>
              <span className="terminal-accent">
                $
              </span>{" "}
              <span className="cursor">_</span>
            </p>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#toolbox"
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1,
          duration: 0.5,
        }}
      >
        <ArrowDown size={15} />

        <span>scroll down</span>
      </motion.a>
    </section>
  );
}

