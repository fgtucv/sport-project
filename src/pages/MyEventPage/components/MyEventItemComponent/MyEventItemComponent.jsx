import { LoadingComponent } from "../../../../components/LoadingComponent/LoadingComponent.jsx";
import { ErrorComponent } from "../../../../components/ErrorComponent/ErrorComponent.jsx";
import { useEffect } from "react";

import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { getGamePlayersThunk } from "../../../../redux/slices/playersSlice/playersThunks.js";
import { selectGamePlayers, selectGamePlayersError, selectGamePlayersStatus } from "../../../../redux/slices/playersSlice/selectors.js";

import { DraftCardComponent } from "../DraftCardComponent/DraftCardComponent.jsx";
import { GameCardHeaderComponent } from "../GameCardHeaderComponent/GameCardHeaderComponent.jsx";
import { GameCardInfoComponent } from "../GameCardInfoComponent/GameCardInfoComponent.jsx";
import { MatchPanelComponent } from "../MatchPanelComponent/MatchPanelComponent.jsx";
import { GameCardActionsComponent } from "../GameCardActionsComponent/GameCardActionsComponent.jsx";

import style from "./MyEventItemComponent.module.scss";
import {
    SPORT_LABELS,
    formatDateTime,
    formatDuration,
    formatPrice,
    formatLevel,
} from "./MyEventItemComponent.utils.js";

export const MyEventItemComponent = ({ obj, deleteCard }) => {
    const location = useLocation();
    const dispatch = useDispatch();

    const players = useSelector((s) => selectGamePlayers(s, obj.id));
    const status = useSelector((s) => selectGamePlayersStatus(s, obj.id));
    const error = useSelector((s) => selectGamePlayersError(s, obj.id));
    const myId = useSelector((s) => s.auth.session?.user?.id);

    useEffect(() => { dispatch(getGamePlayersThunk(obj.id)) }, [dispatch, obj.id]);

    if (obj.status === "Draft") {
        return <DraftCardComponent obj={obj} deleteCard={deleteCard} />;
    }

    const myTeam = players?.find((p) => p.user_id === myId)?.team;
    const winningTeam = obj.winning_team;
    let result;

    if (!winningTeam) {
        result = "draw";
    } else if (status === "succeeded") {
        result = myTeam === winningTeam ? "win" : "loss";
    }

    let playersFeedback;
    if (status === "idle" || status === "loading") {
        playersFeedback = <LoadingComponent title="Завантажуємо гравців…" compact />;
    } else if (status === "failed") {
        playersFeedback = (
            <ErrorComponent
                title="Не вдалося завантажити гравців"
                error={error}
                onRetry={() => dispatch(getGamePlayersThunk(obj.id))}
                compact
            />
        );
    }

    const teamA = {
        name: "Команда A",
        team: "A",
        isWinner: obj.winning_team === "A",
        caption: myTeam === "A" ? "Ви" : "",
    };

    const teamB = {
        name: "Команда B",
        team: "B",
        isWinner: obj.winning_team === "B",
        caption: myTeam === "B" ? "Ви" : "",
    };
    const participants = { name: "Учасники матчу", team: null };
    const scoreCaption = result === "draw" ? "Нічия" : "Фінальний рахунок";

    return (
        <li className={style.game}>
            <GameCardHeaderComponent
                sportLabel={SPORT_LABELS[obj.sport]}
                levelLabel={formatLevel(obj.level_min, obj.level_max)}
                result={result}
            />

            <GameCardInfoComponent
                dateTime={formatDateTime(obj.started_at)}
                dateTimeISO={obj.started_at}
                duration={formatDuration(obj.duration_time)}
                price={formatPrice(obj.price, obj.currency)}
                location={`${obj.location}${obj.court ? ` • Корт ${obj.court}` : ""}`}
            />

            <MatchPanelComponent
                result={result}
                gameId={obj.id}
                teamA={teamA}
                teamB={teamB}
                participants={participants}
                score={obj.score}
                scoreCaption={scoreCaption}
                playersFeedback={playersFeedback}
            />

            <GameCardActionsComponent
                to={`/my-events/${obj.id}`}
                linkState={{ from: location }}
                onDelete={deleteCard}
            />
        </li>
    );
};
