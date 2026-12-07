import { TEAMS } from "../../CreateEventPage.constants.js";
import styles from "./TeamSwitchComponent.module.scss";

export default function TeamSwitchComponent({ value, onChange }) {
  return (
    <div className={styles.group}>
      {TEAMS.map((team) => (
        <button
          key={team.value}
          type="button"
          onClick={() => onChange(team.value)}
          className={[styles.btn, value === team.value && styles.active]
            .filter(Boolean)
            .join(" ")}
        >
          {team.label}
        </button>
      ))}
    </div>
  );
}
