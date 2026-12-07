import styles from "./SectionComponent.module.scss";

export default function SectionComponent({ title, children }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{title}</h2>
      {children}
    </section>
  );
}
