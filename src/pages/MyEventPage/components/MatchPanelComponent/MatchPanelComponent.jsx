import { TeamColumnComponent } from "./components/TeamColumnComponent/TeamColumnComponent.jsx";
import { ScoreColumnComponent } from "./components/ScoreColumnComponent/ScoreColumnComponent.jsx";

import style from "./MatchPanelComponent.module.scss";

export const MatchPanelComponent = ({ result, gameId, teamA, teamB, participants, score, scoreCaption, playersFeedback }) => {
    if (playersFeedback) {
        return (
            <div className={`${style.panel} ${style.panelFeedback}`}>
                <ScoreColumnComponent score={score} caption={scoreCaption} />
                {playersFeedback}
            </div>
        );
    }

    if (result === "draw") {
        return (
            <div className={`${style.panel} ${style.panelDraw}`}>
                <TeamColumnComponent team={participants} gameId={gameId} />
                <ScoreColumnComponent score={score} caption={scoreCaption} />
            </div>
        );
    }

    return (
        <div className={style.panel}>
            <TeamColumnComponent team={teamA} gameId={gameId} />
            <ScoreColumnComponent score={score} caption={scoreCaption} />
            <TeamColumnComponent team={teamB} gameId={gameId} />
        </div>
    );
};
