import { useState } from "react";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { leaveFromGameThunk } from "../../../../redux/games/operations.js";
import { selectUserId } from "../../../../redux/auth/selectors.js";
import { Modal } from "../../../../components/Modal/Modal.jsx";
import { GameSchedule } from "./components/GameSchedule/GameSchedule.jsx";
import { GameLocationAndPlayers } from "./components/GameLocationAndPlayers/GameLocationAndPlayers.jsx";
import { GameStatusBadge } from "./components/GameStatusBadge/GameStatusBadge.jsx";
import { GameDetailsLink } from "./components/GameDetailsLink/GameDetailsLink.jsx";
import style from "./GameCard.module.scss";

export const GameCard = ({ game }) => {
    const dispatch = useDispatch();

    const [isOpen, setIsOpen] = useState(false);
    const [isLeaving, setIsLeaving] = useState(false);

    const userId = useSelector(selectUserId);

    const capacity = game.max_players ?? 4;

    const handleLeave = async () => {
        try {
            setIsLeaving(true)
            await dispatch(leaveFromGameThunk({ gameId: game.id, userId })).unwrap()

            setIsOpen(false)
        } catch (error) {
            toast.error(error.message || "Не вдалось покинути гру")
        } finally {
            setIsLeaving(false)
        }
    }

    return (
        <li className={style.card}>
            <GameSchedule game={game} />
            <GameLocationAndPlayers game={game} capacity={capacity} />
            <GameStatusBadge full={game.players_count >= capacity} />
            <div className={style.actions}>
                <button
                    type="button"
                    className={style.leave}
                    disabled={isLeaving}
                    onClick={() => setIsOpen(true)}
                >
                    Покинути
                </button>
                <GameDetailsLink game={game} />
            </div>
            <Modal
                isOpen={isOpen}
                title="Покинути гру?"
                message="Ви впевнені, що хочете покинути цю гру?"
                buttons={[
                    {
                        text: "Скасувати",
                        type: "outline",
                        action: () => setIsOpen(false),
                        disabled: isLeaving
                    },
                    {
                        text: isLeaving ? "Покидаємо..." : "Покинути",
                        type: "danger",
                        action: handleLeave,
                        disabled: isLeaving
                    }
                ]}
            />
        </li>
    );
};
