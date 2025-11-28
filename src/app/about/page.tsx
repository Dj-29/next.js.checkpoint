import styles from "@/styles/About.module.css";

export default function About() {
  return (
    <div className={styles.container}>
      <h1>About Me</h1>

      <section className={styles.bio}>
        <p>
          I'm a passionate full-stack developer with 5+ years of experience
          building web applications. I love creating beautiful, functional, and
          user-friendly digital experiences.
        </p>
      </section>

      <section className={styles.experience}>
        <h2>Experience</h2>
        <div className={styles.experienceItem}>
          <h3>Senior Developer</h3>
          <p className={styles.company}>Tech Company Inc. (2021 - Present)</p>
          <p>
            Leading development of frontend applications using React and Next.js
          </p>
        </div>
        <div className={styles.experienceItem}>
          <h3>Full Stack Developer</h3>
          <p className={styles.company}>StartUp XYZ (2019 - 2021)</p>
          <p>Built full-stack applications with Node.js and React</p>
        </div>
      </section>

      <section className={styles.education}>
        <h2>Education</h2>
        <div className={styles.eduItem}>
          <h3>Bachelor of Science in Computer Science</h3>
          <p className={styles.school}>University Name (2018)</p>
        </div>
      </section>
    </div>
  );
}
