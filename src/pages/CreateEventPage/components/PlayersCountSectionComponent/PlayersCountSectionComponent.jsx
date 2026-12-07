import { useSelector, useDispatch } from "react-redux";

import { Users } from "lucide-react";

import { setMaxPlayers } from "../../../../redux/slices/createEventSlice/createEventSlice.js";

import SectionComponent from "../SectionComponent/SectionComponent.jsx";

import { PLAYER_COUNTS } from "../../CreateEventPage.constants.js";

import styles from "./PlayersCountSectionComponent.module.scss";

export default function PlayersCountSectionComponent() {
  const dispatch = useDispatch();

  const maxPlayers = useSelector((s) => s.create.form.max_players);

  const onChange = (count) => { dispatch(setMaxPlayers(count)) };

  return (
    <SectionComponent title="Кількість гравців">
      <div className={styles.group}>
        {PLAYER_COUNTS.map((count) => (
          <button
            key={count}
            type="button"
            onClick={() => onChange(count)}
            className={[styles.btn, maxPlayers === count && styles.active]
              .filter(Boolean)
              .join(" ")}
          >
            <Users size={16} />
            {count} гравці
          </button>
        ))}
      </div>
    </SectionComponent>
  );
}
