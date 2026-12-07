import { LoadingComponent } from "../LoadingComponent/LoadingComponent.jsx";
import { ErrorComponent } from "../ErrorComponent/ErrorComponent.jsx";
import { getGamePlayersThunk } from "../../redux/slices/playersSlice/playersThunks.js";
import { useDispatch, useSelector } from "react-redux";

import { selectGamePlayers, selectGamePlayersError, selectGamePlayersStatus } from "../../redux/slices/playersSlice/selectors.js";

import { PlayerComponent } from "./components/PlayerComponent/PlayerComponent.jsx";

import style from "./PlayersComponent.module.scss";

export const PlayersComponent = ({ gameId, team = null }) => {
    const dispatch = useDispatch();
    const players = useSelector((state) => selectGamePlayers(state, gameId));
    const status = useSelector((state) => selectGamePlayersStatus(state, gameId));

    const error = useSelector((state) => selectGamePlayersError(state, gameId));

    if (status === "loading") return <LoadingComponent title="Завантажуємо гравців…" compact />;
    if (status === "failed") {
        return (
            <ErrorComponent
                title="Не вдалося завантажити гравців"
                error={error}
                onRetry={() => dispatch(getGamePlayersThunk(gameId))}
                compact
            />
        );
    }
    if (status === "idle") return null;

    const filteredPlayers = team === null
        ? players
        : players.filter((player) => player.team === team);

    return (
        <ul className={style.players}>
            {
                filteredPlayers.map((p) => (
                        <PlayerComponent
                            key={p.user_id}
                            player={p}
                        />
                ))

            }
        </ul>
    );
};