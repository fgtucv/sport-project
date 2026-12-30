import shared from "../shared.module.scss";
import style from "./GameHeader.module.scss";

export function GameHeader({ location, sport, type, upcoming }) {
    return (
        <header>
            <div className={shared.row}>
                <h1>{location}</h1>
                <span className={shared.status}>{upcoming ? "Ви в грі" : "Гра розпочалася"}</span>
            </div>
            <div className={style.tags}><span>{sport}</span><span>{type}</span></div>
        </header>
    );
}
