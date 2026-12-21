import { NavLink } from "react-router-dom";
import style from "./GamesNavigation.module.scss";

export const GamesNavigation = ({ count }) => (
    <header className={style.header}>
        <h1>Ігри</h1>
        <nav className={style.navigation} aria-label="Розділи ігор">
            <NavLink to="/" end>Знайти гру</NavLink>
            <NavLink to="/my-events" end>
                Мої ігри
                {count != null && <span className={style.count}>{count}</span>}
            </NavLink>
        </nav>
    </header>
);
