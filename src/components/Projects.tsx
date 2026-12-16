import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import { projects, type ProjectData } from "@/data/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="proyectos" className={styles.projectsSection}>
      <FadeIn className={styles.sectionHeader}>
        <div className="section-label">
          <span className="accent-line" aria-hidden="true" />
          Proyectos Destacados
        </div>
        <h2 className={styles.sectionTitle}>Sistemas en Producción y Arquitectura</h2>
        <p className={styles.sectionDescription}>
          Casos de estudio reales enfocados en desacoplamiento de dominio,
          integridad transaccional y despliegue automatizado.
        </p>
      </FadeIn>

      <div className={styles.projectsList}>
        {projects.map((project, idx) => (
          <FadeIn key={project.id} delayMs={idx * 60}>
            <ProjectRow project={project} index={idx} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function ProjectRow({
  project,
  index,
}: {
  project: ProjectData;
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <article className={styles.projectRow}>
      <div
        className={`${styles.projectContainer} ${
          isEven ? styles.projectContainerEven : styles.projectContainerOdd
        }`}
      >
        <Link
          href={`/proyectos/${project.id}`}
          aria-label={`Explorar caso de estudio ${project.title}`}
          className={`${styles.viewportFrame} ${
            isEven ? styles.imageContainerEven : styles.imageContainerOdd
          }`}
        >
          <div className={styles.frameChrome} aria-hidden="true">
            <div className={styles.chromeDots}>
              <span className={styles.chromeDot} />
              <span className={styles.chromeDot} />
              <span className={styles.chromeDot} />
            </div>
            <span className={styles.archBadge} style={{ color: project.accent }}>
              {project.architectureLabel}
            </span>
          </div>

          <div
            className={styles.imageStage}
            style={{ backgroundColor: project.bgColor ?? "#07070a" }}
          >
            <Image
              src={project.image}
              alt={`Vista principal del proyecto ${project.title}`}
              fill
              sizes="(max-width: 900px) 100vw, 620px"
              style={{ objectFit: project.fit ?? "cover" }}
            />
            <div className={styles.imageScrim} aria-hidden="true" />
          </div>
        </Link>

        <div
          className={isEven ? styles.textContentEven : styles.textContentOdd}
        >
          <div className={styles.projectMetaRow}>
            <span className={styles.projectYear}>{project.year}</span>
          </div>

          <h3 className={styles.projectTitle}>{project.title}</h3>
          <p
            className={styles.projectSubtitle}
            style={{ color: project.accent }}
          >
            {project.subtitle}
          </p>

          <p className={styles.projectDescription}>{project.shortDesc}</p>

          <div className={styles.metricsStrip}>
            {project.metrics.map((metric) => (
              <div key={metric.label} className={styles.metricCell}>
                <div
                  className={styles.metricValue}
                  style={{ color: project.accent }}
                >
                  {metric.value}
                </div>
                <div className={styles.metricLabel}>{metric.label}</div>
              </div>
            ))}
          </div>

          <div className={styles.tagsList}>
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={styles.tag}
                style={{
                  background: `${project.accent}12`,
                  color: project.accent,
                  borderColor: `${project.accent}28`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            href={`/proyectos/${project.id}`}
            className={styles.ctaLink}
            style={{
              color: project.accent,
              borderBottomColor: `${project.accent}50`,
            }}
          >
            Explorar caso de estudio <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
