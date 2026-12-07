import { Mail } from "lucide-react";

type SocialName = "github" | "linkedin" | "x";

function SocialIcon({ name }: { name: SocialName }) {
  if (name === "github") {
    return (
      <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .5a12 12 0 0 0-3.79 23.38c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.4-1.33-1.77-1.33-1.77-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.16 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.64.25 2.86.13 3.16.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.82.57A12 12 0 0 0 12 .5Z" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.48v6.26ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.1 20.45H3.54V9H7.1v11.45ZM22.2 0H1.79C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.79 24H22.2c.99 0 1.8-.78 1.8-1.75V1.75C24 .78 23.19 0 22.2 0Z" />
      </svg>
    );
  }

  return (
    <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.6-9.83L.12 1.15h7.59l5.24 6.93 5.95-6.93Zm-1.29 19.49h2.04L6.49 3.24H4.3l13.31 17.4Z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="page-section contact-section">
      <div className="section-container contact-layout">
        <div>
          <h2 className="section-heading">
            let’s talk<span className="heading-period">.</span>
          </h2>
        </div>
        <div className="contact-details">
          <p className="contact-copy">
            interested in something i’ve worked on? i’d be glad to hear from you.
          </p>
          <div className="contact-links">
            <a href="https://github.com/AnushaH22" target="_blank" rel="noreferrer" aria-label="github">
              <SocialIcon name="github" />
            </a>
            <a href="https://www.linkedin.com/in/anushahiremath" target="_blank" rel="noreferrer" aria-label="linkedin">
              <SocialIcon name="linkedin" />
            </a>
            <a href="mailto:anushahiremath2210@gmail.com" aria-label="mail">
              <Mail size={20} aria-hidden="true" />
            </a>
            <a href="https://x.com/hiremath221004" target="_blank" rel="noreferrer" aria-label="x">
              <SocialIcon name="x" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
