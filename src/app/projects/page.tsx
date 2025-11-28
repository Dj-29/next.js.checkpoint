import ProjectCard from "@/app/components/ProjectCard";
import { projects } from "@/app/data/projects";
import styles from "@/styles/Project.module.css";

export default function Projects() {
  return (
    <div className={styles.container}>
      <h1>My Projects</h1>
      <p className={styles.intro}>
        Here are some of my recent projects and work samples.
      </p>

      <div className={styles.projectGrid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  );
}
