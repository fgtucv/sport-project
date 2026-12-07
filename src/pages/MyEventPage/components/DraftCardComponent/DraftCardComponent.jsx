import { Link, useLocation } from "react-router-dom";

import { DraftIconComponent } from "../../../../components/Icons/index.js";

import style from "./DraftCardComponent.module.scss";

const formatedTitel = (type, sport) => {
    const firstPart = type === "tournamentEventsCard" ? "Турнір" : type === "gameEventsCard" ? "Гра" : "Кваліфікація";
    const secondPart = sport === "PADEL" ? "з паделу" : "з тенісу";

    return `${firstPart} ${secondPart}`;
};

export const DraftCardComponent = ({ obj, deleteCard }) => {
    const location = useLocation();

    return (
        <li>
            <Link to={`/my-events/${obj.id}`} state={{ from: location }} className={style.draft} id={obj.id}>
                <h2 className={style.title}>{formatedTitel(obj.typeOfGame, obj.sportType)}</h2>
                <div className={style.body}>
                    <DraftIconComponent className={style.icon} />
                    <span className={style.text}>Редагувати чернетку</span>
                </div>
                <button onClick={deleteCard} type="button" className={style.deleteButton}>
                    Видалити чернетку
                </button>
            </Link>
        </li>
    );
};
