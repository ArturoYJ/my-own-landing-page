import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import ProjectCarousel from "@/components/ProjectCarousel";
import { projects, projectsById } from "@/data/projects";
import styles from "./ProjectDetail.module.css";

type Params = { id: string };

export async function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projectsById[id];
  if (!project) return {};

  return {
    title: `${project.title} — Arturo Yion Jaime`,
    description: project.overview,
    alternates: {
      canonical: `/proyectos/${project.id}`,
    },
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.overview,
      url: `https://arturoyion.com/proyectos/${project.id}`,
      type: "article",
    },
  };
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;
  const project = projectsById[id];
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <div className="dot-grid" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />

      <Nav />
      <main className={styles.main}>
        <div className={styles.heroHeader}>
          <div
            className={styles.heroGlow}
            style={{
              background: `radial-gradient(ellipse 60% 60% at 80% 50%, ${project.accent}10, transparent)`,
            }}
            aria-hidden="true"
          />

          <div className={styles.headerInner}>
            <Link href="/#proyectos" className={styles.backLink}>
              <span aria-hidden="true">←</span> Volver a proyectos
            </Link>

            <div className="section-label">
              <span className="accent-line" aria-hidden="true" />
              {project.year} · {project.architectureLabel}
            </div>

            <h1 className={styles.title}>{project.title}</h1>
            <p className={styles.subtitle} style={{ color: project.accent }}>
              {project.subtitle}
            </p>
          </div>
        </div>

        <div className={styles.contentGrid}>
          <div>
            <ProjectCarousel
              images={project.images}
              title={project.title}
              accent={project.accent}
              fit={project.fit}
              aspectRatio={project.aspectRatio}
              bgColor={project.bgColor}
            />

            <div className={styles.metricsRow}>
              {project.metrics.map((metric) => (
                <div key={metric.label} className={styles.metricCard}>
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

            <h2 className={styles.sectionHeading}>Descripción general</h2>
            <p className={styles.overview}>{project.overview}</p>

            <h2 className={styles.sectionHeading}>Desafíos técnicos</h2>
            <ul className={styles.list}>
              {project.challenges.map((challenge, i) => (
                <li key={i} className={styles.listItem}>
                  <span
                    className={styles.listIndex}
                    style={{ color: project.accent }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.listText}>{challenge}</span>
                </li>
              ))}
            </ul>

            <h2 className={styles.sectionHeading}>Resultados</h2>
            <ul className={styles.list}>
              {project.results.map((result, i) => (
                <li key={i} className={styles.listItem}>
                  <span
                    className={styles.listIndex}
                    style={{ color: project.accent }}
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span className={styles.listText}>{result}</span>
                </li>
              ))}
            </ul>

            <Link
              href={`/proyectos/${nextProject.id}`}
              className={styles.nextProjectCard}
            >
              <div>
                <p className={styles.nextEyebrow}>Siguiente caso de estudio</p>
                <p className={styles.nextTitle}>
                  {nextProject.title} — {nextProject.architectureLabel}
                </p>
              </div>
              <span
                className={styles.nextArrow}
                style={{ color: nextProject.accent }}
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.stickyBox}>
              <div
                className={styles.sidebarCard}
                style={{ borderColor: `${project.accent}28` }}
              >
                <div className={`section-label ${styles.sidebarLabel}`}>
                  <span className="accent-line" aria-hidden="true" />
                  Stack
                </div>
                <div className={styles.tagsWrap}>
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
              </div>

              <div className={styles.sidebarCard}>
                <div className={`section-label ${styles.sidebarLabel}`}>
                  <span className="accent-line" aria-hidden="true" />
                  Repositorio
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.repoLink}
                >
                  <span>Ver código en GitHub</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
