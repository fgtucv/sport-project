import styles from "./InputComponent.module.scss";

// as="input" (за замовчуванням) або as="select"
export default function InputComponent({ as: Tag = "input", className = "", ...props }) {
  return <Tag className={[styles.input, className].join(" ")} {...props} />;
}
