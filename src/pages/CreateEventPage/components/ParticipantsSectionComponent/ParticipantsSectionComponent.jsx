import { useEffect, useState } from "react";

import { useSelector, useDispatch } from "react-redux";
import { toast } from "sonner";

import { Plus, X, UserCheck } from "lucide-react";

import {
  addPlayerAction,
  deletePlayerAction,
  changePlayerAction
} from "../../../../redux/slices/createEventSlice/createEventSlice.js"

import { cheackPlayerService } from "../../../../api/services/playersServices.js";

import SectionComponent from "../SectionComponent/SectionComponent.jsx";
import InputComponent from "../InputComponent/InputComponent.jsx";
import ToggleComponent from "../ToggleComponent/ToggleComponent.jsx";
import TeamSwitchComponent from "../TeamSwitchComponent/TeamSwitchComponent.jsx";

import styles from "./ParticipantsSectionComponent.module.scss";

export default function ParticipantsSectionComponent() {
  const dispatch = useDispatch();

  const creatorId = useSelector((s) => s.auth.session?.user?.id);
  const creatorNickname = useSelector((s) => s.auth?.profile?.nickname);
  const maxPlayers = useSelector((s) => s.create.form?.max_players);
  const players = useSelector((s) => s.create.players);

  const [creatorJoins, setCreatorJoins] = useState(false);
  const [newPlayerName, setNewPlayerName] = useState("");

  useEffect(() => {
    if (!creatorId || !creatorNickname) return;

    if (creatorJoins) {
      dispatch(addPlayerAction({ nickname: creatorNickname, id: creatorId }))
    } else {
      dispatch(deletePlayerAction(creatorNickname))
    }
  }, [creatorId, creatorJoins, creatorNickname, dispatch])

  const creatorTeam = players.find((p) => p.nickname === creatorNickname)?.team || null;
  const freeSlots = maxPlayers - players.length;

  const addPlayer = ({ nickname, id }) => dispatch(addPlayerAction({ nickname, id }));
  const changePlayer = (playerData) => dispatch(changePlayerAction(playerData));
  const removePlayer = (nickname) => dispatch(deletePlayerAction(nickname));

  const verifPlayer = async (nickname) => {
    if (nickname.length === 0) return;
    if (players.find((p) => p.nickname === nickname)) {
      toast.warning("Ви вже додали цього гравця")
      return;
    };
    if (players.length >= maxPlayers) {
      toast.warning("Немає вільних місць");
      return;
    }

    try {
      const { success, player } = await cheackPlayerService(nickname);

      if (success) {
        addPlayer(player)
        setNewPlayerName("")
      }
    } catch (e) {
      if (e.message === "Player is not found") {
        toast.warning(`Гравця ${nickname} не знайдено`)
        return;
      }

      toast.error("Помилка при перевірці гравця", { description: "Спробуйте пізніше" })
    }
  };

  return (
    <SectionComponent title="Учасники">
      <div className={styles.stack}>
        {/* Організатор: приєднатися чи ні */}
        <ToggleComponent
          checked={creatorJoins}
          onChange={setCreatorJoins}
          label="Приєднатися до гри"
          hint="Вас буде додано як учасника автоматично"
        />

        {creatorJoins && (
          <div className={styles.row}>
            <span className={styles.name}>
              <UserCheck size={16} />
              Ви
            </span>
            <TeamSwitchComponent value={creatorTeam} onChange={(team) => changePlayer({ nickname: creatorNickname, team })} />
          </div>
        )}

        {/* Додані гравці */}
        {players.filter((p) => p.nickname !== creatorNickname).map((player) => (
          <div key={player.nickname} className={styles.row}>
            <span className={styles.name}>{player.nickname}</span>
            <div className={styles.actions}>
              <TeamSwitchComponent
                value={player.team}
                onChange={(team) => changePlayer({ nickname: player.nickname, team })}
              />
              <button
                type="button"
                onClick={() => removePlayer(player.nickname)}
                aria-label={`Видалити ${player.name}`}
                className={styles.remove}
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ))}

        {/* Додати гравця */}
        {freeSlots > 0 ? (
          <div className={styles.addRow}>
            <InputComponent
              type="text"
              placeholder="Ім'я гравця: fgtucv"
              value={newPlayerName}
              onChange={(e) => setNewPlayerName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  verifPlayer(newPlayerName);
                }
              }}
            />
            <button type="button" onClick={() => verifPlayer(newPlayerName)} className={styles.addBtn}>
              <Plus size={16} />
              Додати
            </button>
          </div>
        ) : (
          <p className={styles.note}>Усі місця зайняті</p>
        )}

        <p className={styles.hint}>
          Вільних місць: {Math.max(freeSlots, 0)} з {maxPlayers}
        </p>
      </div>
    </SectionComponent>
  );
}
