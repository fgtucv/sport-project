import { AuthPrompt } from "../../../../../../components/AuthPrompt/AuthPrompt.jsx";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGamePlayersThunk } from "../../../../../../redux/players/operations.js";
import { selectAuthSession } from "../../../../../../redux/auth/selectors.js";
import {
    selectGamePlayers,
    selectGamePlayersStatus
} from "../../../../../../redux/players/selectors.js";
import style from "./GameLocationAndPlayers.module.scss";

const initials = profile => {
    const name = [profile?.first_name, profile?.last_name].map(part => part?.[0]).join("");
    return (name || profile?.nickname?.slice(0, 2) || "?").toUpperCase();
};

export const GameLocationAndPlayers = ({ game, capacity }) => {
    const dispatch = useDispatch();

    const isAuth = !!useSelector(selectAuthSession);
    const status = useSelector(state => selectGamePlayersStatus(state, game.id))
    const players = useSelector(state => status === "succeeded" ? selectGamePlayers(state, game.id) : null);

    useEffect(() => {
        if (isAuth) {
            dispatch(getGamePlayersThunk(game.id));
        }
    }, [dispatch, game.id, isAuth]);

    const count = players?.length ?? game.players_count ?? 0;
    return (
        <div className={style.location}>
            <strong>{game.location}</strong>
            {
                isAuth ? (
                    <div className={style.players} aria-label={`Гравців: ${count} з ${capacity}`}>
                        {players ? players.map(({ user_id, profiles }) => (
                            <span key={user_id} title={profiles?.nickname}>
                                {profiles?.avatar_url
                                    ? <img src={profiles.avatar_url} alt={profiles.nickname ?? ""} />
                                    : initials(profiles)}
                            </span>
                        )) : <small>{count} / {capacity}</small>}
                        {players && Array.from({ length: capacity - count }, (_, index) => (
                            <span key={index} className={style.slot} aria-hidden="true">+</span>
                        ))}
                    </div>
                ) : <AuthPrompt />
            }
        </div>
    );
};
