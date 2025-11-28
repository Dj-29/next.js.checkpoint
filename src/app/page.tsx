import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Welcome to My Portfolio</h1>
          <p>Full Stack Developer | Web Designer | Problem Solver</p>
          <div className={styles.ctaButtons}>
            <Link href="/projects" className={styles.primaryBtn}>
              View My Work
            </Link>
            <Link href="/contact" className={styles.secondaryBtn}>
              Get in Touch
            </Link>
          </div>
        </div>
        <div className={styles.heroImage}>
          <Image
            src="/images/profile.jpg"
            alt="Profile"
            width={300}
            height={300}
            priority
          />
        </div>
      </section>

      <section className={styles.skills}>
        <h2>Skills & Technologies</h2>
        <div className={styles.skillGrid}>
          <div className={styles.skillCard}>
            <h3>Frontend</h3>
            <p>React, Next.js, TypeScript, Tailwind CSS</p>
          </div>
          <div className={styles.skillCard}>
            <h3>Backend</h3>
            <p>Node.js, Express, MongoDB, PostgreSQL</p>
          </div>
          <div className={styles.skillCard}>
            <h3>Tools</h3>
            <p>Git, Docker, AWS, Vercel</p>
          </div>
        </div>
      </section>
    </div>
  );
}
