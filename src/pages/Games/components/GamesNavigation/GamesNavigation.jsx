import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

import { selectUserId } from "../../../../redux/auth/selectors.js";
import { selectPastGames, selectPastStatus } from "../../../../redux/games/selectors.js";

import style from "./GamesNavigation.module.scss";

export const GamesNavigation = () => {
    const userId = useSelector(selectUserId);
    const games = useSelector(selectPastGames);
    const status = useSelector(selectPastStatus);

    return (
        <nav className={style.navigation} aria-label="Розділи ігор">
            <NavLink to="/" end>Ігри</NavLink>
            <NavLink to="/my-events" end>
                Мої ігри
                {userId && status === "succeeded" && (
                    <span className={style.count}>{games.length}</span>
                )}
            </NavLink>
        </nav>
    );
};
