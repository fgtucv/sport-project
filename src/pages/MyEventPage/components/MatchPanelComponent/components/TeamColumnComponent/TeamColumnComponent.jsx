import { Star } from "lucide-react";
import { PlayersComponent } from "../../../../../../components/PlayersComponent/PlayersComponent.jsx";
import style from "../../MatchPanelComponent.module.scss";

export const TeamColumnComponent = ({ team, gameId }) => (
    <div className={style.team}>
        <PlayersComponent gameId={gameId} team={team.team} />
        <span className={`${style.teamName} ${team.isWinner ? style.teamWinner : ""}`}>
            {team.name}
            {team.isWinner && <Star size={10} fill="currentColor" />}
        </span>
        {team.caption && <span className={style.caption}>{team.caption}</span>}
    </div>
);
