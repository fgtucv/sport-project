import { AuthPrompt } from "../../../../components/AuthPrompt/AuthPrompt.jsx";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectAuthSession } from "../../../../redux/auth/selectors.js";
import { getGamePlayersThunk } from "../../../../redux/players/operations.js";
import { selectGamePlayers, selectGamePlayersStatus } from "../../../../redux/players/selectors.js";
import { GameHeader } from "../GameHeader/GameHeader.jsx";
import { GameInfo } from "../GameInfo/GameInfo.jsx";
import { GameLocation } from "../GameLocation/GameLocation.jsx";
import { GameParticipation } from "../GameParticipation/GameParticipation.jsx";
import { GamePlayers } from "../GamePlayers/GamePlayers.jsx";
import { GameResult } from "../GameResult/GameResult.jsx";
import { GameSummary } from "../GameSummary/GameSummary.jsx";
import { PlayerLevels } from "../PlayerLevels/PlayerLevels.jsx";
import style from "./GameDetails.module.scss";

const sports = { padel: "Падел", tennis: "Теніс", squash: "Сквош" };
const types = { game: "Дружня гра", tournament: "Турнір", qualification: "Кваліфікація" };

export function GameDetails({ game, userId }) {
    const dispatch = useDispatch();
    const isAuth = !!useSelector(selectAuthSession);
    const players = useSelector(state => selectGamePlayers(state, game.id));
    const status = useSelector(state => selectGamePlayersStatus(state, game.id));

    useEffect(() => {
        if (isAuth && status === "idle") dispatch(getGamePlayersThunk(game.id));
    }, [dispatch, game.id, status, isAuth]);

    const start = new Date(game.started_at);
    const upcoming = start.getTime() > Date.now();
    const sport = sports[game.sport] ?? game.sport;
    const type = types[game.type] ?? game.type;
    const count = isAuth && status === "succeeded" ? players.length : game.players_count;
    const capacity = `${count ?? 0} / ${game.max_players ?? 4}`;

    return (
        <div className={style.page}>
            <GameHeader location={game.location} sport={sport} type={type} upcoming={upcoming} />
            <GameSummary game={game} start={start} capacity={capacity} />
            <div className={style.columns}>
                <div className={style.stack}>
                    <GameInfo game={game} sport={sport} type={type} />
                    <PlayerLevels game={game} />
                    <GameResult game={game} upcoming={upcoming} />
                </div>
                <aside className={style.stack}>
                    <GameParticipation gameId={game.id} upcoming={upcoming} />
                    {isAuth ? (
                        <GamePlayers
                            players={players}
                            status={status}
                            capacity={capacity}
                            hostId={game.host_id}
                            userId={userId}
                            onRetry={() => dispatch(getGamePlayersThunk(game.id))}
                        />
                    ) : <AuthPrompt />}
                    <GameLocation game={game} />
                </aside>
            </div>
        </div>
    );
}
