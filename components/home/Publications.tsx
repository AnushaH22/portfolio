import { ArrowUpRight } from "lucide-react";

const publicationUrl =
  "https://link.springer.com/chapter/10.1007/978-3-032-43784-6_3";

export default function Publications() {
  return (
    <section id="publications" className="page-section publications-section">
      <div className="section-container">
        <h2 className="section-heading">
          publications<span className="heading-period">.</span>
        </h2>
        <article className="publication-item">
          <div className="publication-copy">
            <h3>
              Enhanced Lung Cancer Detection to Predict Recurrence of NSCLC
              Through Multimodal Data Integration
            </h3>
            <p>
              Combines clinical data processed through an artificial neural
              network with PET/CT images analyzed by a convolutional neural
              network. A perceptron-based fusion model brings both streams
              together to predict NSCLC recurrence; the abstract reports
              97.67% test accuracy, outperforming single-modality models.
            </p>
          </div>
          <a href={publicationUrl} target="_blank" rel="noreferrer">
            view publication <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}
