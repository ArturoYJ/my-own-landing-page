import FadeIn from "@/components/FadeIn";
import { experiences } from "@/data/experience";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experiencia" className={styles.experienceSection}>
      <div className={styles.container}>
        <FadeIn>
          <div className="section-label">
            <span className="accent-line" aria-hidden="true" />
            Experiencia Profesional
          </div>
          <h2 className={styles.sectionTitle}>Impacto en Producción</h2>
          <p className={styles.sectionDescription}>
            Ingeniería Frontend combinada con aseguramiento de calidad End-to-End
            y auditoría de seguridad basada en roles.
          </p>
        </FadeIn>

        {experiences.map((exp, idx) => (
          <FadeIn key={exp.id} delayMs={idx * 90}>
            <article className={styles.card}>
              <div className={styles.cardTop}>
                <div>
                  <h3 className={styles.company}>{exp.company}</h3>
                  <p className={styles.role}>{exp.role}</p>
                </div>
                <div className={styles.metaCluster}>
                  <span className={styles.modalityBadge}>{exp.modality}</span>
                  <span className={styles.periodBadge}>{exp.period}</span>
                </div>
              </div>

              <p className={styles.summary}>{exp.summary}</p>

              <div className={styles.metricsGrid}>
                {exp.metrics.map((metric) => (
                  <div key={metric.label} className={styles.metricBox}>
                    <div className={styles.metricValue}>{metric.value}</div>
                    <div className={styles.metricLabel}>{metric.label}</div>
                  </div>
                ))}
              </div>

              <ul className={styles.highlightsList}>
                {exp.highlights.map((item, hIdx) => (
                  <li key={hIdx} className={styles.highlightItem}>
                    <span className={styles.highlightIndex} aria-hidden="true">
                      {String(hIdx + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.techList}>
                {exp.technologies.map((tech) => (
                  <span key={tech} className={styles.techTag}>
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
