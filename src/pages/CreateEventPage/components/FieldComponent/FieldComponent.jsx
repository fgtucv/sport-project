import styles from "./FieldComponent.module.scss";

export default function FieldComponent({ label, icon: Icon, children }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>
        {Icon && <Icon size={14} />}
        {label}
      </span>
      {children}
    </label>
  );
}
