import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { LeaveGameButton } from "../../../Games/components/GameCard/LeaveGameButton.jsx";
import shared from "../shared.module.scss";
import style from "./GameParticipation.module.scss";

export function GameParticipation({ gameId, upcoming }) {
    const navigate = useNavigate();

    return (
        <section>
            <h2>Ваша участь</h2>
            <span className={shared.status}>Підтверджено</span>
            {upcoming && (
                <LeaveGameButton gameId={gameId} className={style.leave}
                    onLeft={() => navigate("/my-events", { replace: true })}>
                    <LogOut size={16} aria-hidden="true" /> Покинути гру
                </LeaveGameButton>
            )}
        </section>
    );
}
