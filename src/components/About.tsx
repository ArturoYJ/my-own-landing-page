import FadeIn from "@/components/FadeIn";
import styles from "./About.module.css";

const academicAreas = [
  "Arquitectura de Software",
  "Desarrollo Web",
  "Diseño de APIs RESTful",
  "BD Relacionales",
] as const;

const awsTopics = [
  "Infraestructura Cloud",
  "EC2 & RDS",
  "IAM & Seguridad",
] as const;

export default function About() {
  return (
    <section id="sobre-mi" className={styles.aboutSection}>
      <div className={styles.container}>
        <FadeIn>
          <div className="section-label">
            <span className="accent-line" aria-hidden="true" />
            Sobre mí
          </div>

          <h2 className={styles.sectionTitle}>
            Construyo con <span className={styles.accent}>propósito</span>,
            <br />
            no con plantillas.
          </h2>

          <p className={styles.bioParagraph}>
            Soy Ingeniero de Software en formación y{" "}
            <strong>Full-Stack Developer</strong> enfocado en aplicaciones
            robustas bajo principios de <strong>Clean Architecture</strong> y{" "}
            <strong>SOLID</strong>.
          </p>
          <p className={styles.bioParagraph}>
            Diseño sistemas escalables con el stack PERN, Kotlin/Ktor y
            despliegue en infraestructuras Cloud como AWS y Docker, priorizando
            el desacoplamiento de la lógica de negocio y la integridad
            transaccional en PostgreSQL.
          </p>
          <p className={styles.bioParagraph}>
            Resuelvo problemas desde sus{" "}
            <strong>fundamentos teóricos</strong>, uniendo calidad End-to-End y
            mantenibilidad a largo plazo.
          </p>
        </FadeIn>

        <FadeIn delayMs={120} className={styles.rightColumn}>
          <div className={styles.educationCard}>
            <div className={`section-label ${styles.cardLabel}`}>
              <span className="accent-line" aria-hidden="true" />
              Formación
            </div>
            <p className={styles.universityName}>
              Universidad Politécnica de Chiapas
            </p>
            <p className={styles.degreeName}>
              Ingeniería en Desarrollo de Software · 7.° Cuatrimestre
            </p>
            <p className={styles.period}>Ago. 2024 – Dic. 2027</p>
            <div className={styles.areasList}>
              {academicAreas.map((area) => (
                <span key={area} className={styles.areaTag}>
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.educationCard}>
            <div className={`section-label ${styles.cardLabel}`}>
              <span className="accent-line" aria-hidden="true" />
              Certificaciones
            </div>
            <p className={styles.universityName}>
              AWS Academy Cloud Foundations
            </p>
            <p className={styles.degreeName}>Amazon Web Services (AWS)</p>
            <p className={styles.period}>Abril 2025</p>
            <div className={styles.areasList}>
              {awsTopics.map((topic) => (
                <span key={topic} className={styles.certBadge}>
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.infoCardsRow}>
            <div className={styles.infoCard}>
              <p className={styles.infoCardLabel}>Ubicación</p>
              <p className={styles.locationPrimary}>Tuxtla Gutiérrez</p>
              <p className={styles.locationSecondary}>Chiapas, México</p>
            </div>

            <div className={styles.infoCard}>
              <p className={styles.infoCardLabel}>Idiomas</p>
              <p className={styles.languageItem}>Español Nativo</p>
              <p className={styles.languageItem}>
                Inglés{" "}
                <span className={styles.languageLevel}>Técnico (B1)</span>
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
