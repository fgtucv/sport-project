import { Link } from "react-router-dom";
import style from "./MyEventNavigation.module.scss";

export const MyEventNavigation = ({ count }) => (
    <nav className={style.tabs} aria-label="Період ігор">
        <Link to="/my-events" aria-current="page">
            Майбутні {count != null && <span>{count}</span>}
        </Link>
        <Link to="/404">Минулі</Link>
    </nav>
);
