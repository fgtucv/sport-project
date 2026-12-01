import { useSelector } from "react-redux";

import { selectGamePlayers, selectGamePlayersStatus } from "../../redux/slices/playersSlice/selectors.js";

import { Player } from "./components/Player/Player.jsx";

import style from "./Players.module.scss";

export const Players = ({ gameId, maxPlayers, team = null }) => {
    const players = useSelector((state) => selectGamePlayers(state, gameId));
    const status = useSelector((state) => selectGamePlayersStatus(state, gameId));

    const filteredPlayers = team === null
        ? players
        : players.filter((player) => player.team === team);

    const playersToRender = status === "succeeded" ?
        filteredPlayers :
        status === "loading" ?
            Array(maxPlayers).fill("loading") : [];

    return (
        <ul className={style.players}>
            {
                playersToRender.map((p, i) => (
                        <Player
                            key={p === "loading" ? `${gameId}-loading-${i}` : p.user_id}
                            player={p}
                        />
                ))

            }
        </ul>
    );
};