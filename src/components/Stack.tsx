import type { CSSProperties } from "react";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import styles from "./Stack.module.css";

interface SkillItem {
  readonly name: string;
  readonly icon: string;
}

interface SkillGroup {
  readonly category: string;
  readonly color: string;
  readonly icon: string;
  readonly skills: readonly SkillItem[];
}

const stackGroups: readonly SkillGroup[] = [
  {
    category: "Frontend",
    color: "#3b82f6",
    icon: "/icons/frontend.svg",
    skills: [
      { name: "React 19", icon: "/icons/react.svg" },
      { name: "Next.js 16", icon: "/icons/next.svg" },
      { name: "Angular", icon: "/icons/angular.svg" },
      { name: "TypeScript", icon: "/icons/typeScript.svg" },
    ],
  },
  {
    category: "Backend",
    color: "#10b981",
    icon: "/icons/backend.png",
    skills: [
      { name: "Node.js", icon: "/icons/node.svg" },
      { name: "Express.js", icon: "/icons/express.png" },
      { name: "Kotlin", icon: "/icons/kotlin.svg" },
      { name: "Ktor", icon: "/icons/ktor.svg" },
    ],
  },
  {
    category: "Databases",
    color: "#f59e0b",
    icon: "/icons/db.svg",
    skills: [
      { name: "PostgreSQL", icon: "/icons/postgresSQL.svg" },
      { name: "MongoDB", icon: "/icons/mongodb.svg" },
      { name: "MySQL", icon: "/icons/mySQL.svg" },
      { name: "Firebase", icon: "/icons/fireBase.svg" },
    ],
  },
  {
    category: "Cloud & DevOps",
    color: "#8b5cf6",
    icon: "/icons/cloud.svg",
    skills: [
      { name: "AWS (EC2, RDS)", icon: "/icons/aws.svg" },
      { name: "Docker", icon: "/icons/docker.svg" },
      { name: "GitHub Actions", icon: "/icons/gitHubActions.svg" },
    ],
  },
  {
    category: "Quality & Tools",
    color: "#ec4899",
    icon: "/icons/terminal.png",
    skills: [
      { name: "Playwright E2E", icon: "/icons/playwright.svg" },
      { name: "Git", icon: "/icons/git.svg" },
      { name: "Postman", icon: "/icons/postman.svg" },
      { name: "Figma", icon: "/icons/figma.svg" },
    ],
  },
];

export default function Stack() {
  return (
    <section id="stack" className={styles.stackSection}>
      <div className={styles.container}>
        <FadeIn>
          <div className="section-label">
            <span className="accent-line" aria-hidden="true" />
            Capacidades Técnicas
          </div>
          <h2 className={styles.sectionTitle}>Stack Técnico</h2>
          <p className={styles.sectionDescription}>
            Tecnologías seleccionadas por seguridad de tipos, aislamiento de
            dominio y eficiencia en tiempo de ejecución.
          </p>
        </FadeIn>

        <div className={styles.skillsGrid}>
          {stackGroups.map((group, idx) => (
            <FadeIn key={group.category} delayMs={idx * 70}>
              <div className={styles.stackCol}>
                <div className={styles.categoryHeader}>
                  <span className={styles.categoryIcon}>
                    <Image
                      src={group.icon}
                      alt=""
                      width={22}
                      height={22}
                      style={{ objectFit: "contain" }}
                    />
                  </span>
                  <h3 className={styles.categoryTitle}>{group.category}</h3>
                </div>

                <div className={styles.skillsList}>
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      style={{ "--group-color": group.color } as CSSProperties}
                      className={styles.skillRow}
                    >
                      <span className={styles.skillIcon}>
                        <Image
                          src={skill.icon}
                          alt={`Logo de ${skill.name}`}
                          width={20}
                          height={20}
                          loading="lazy"
                          style={{ objectFit: "contain" }}
                        />
                      </span>
                      <span className={styles.skillName}>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
