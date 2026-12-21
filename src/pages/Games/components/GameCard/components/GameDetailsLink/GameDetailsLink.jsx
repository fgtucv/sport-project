import { ChevronRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import style from "./GameDetailsLink.module.scss";

export const GameDetailsLink = ({ game }) => {
    const from = useLocation();
    return (
        <Link className={style.details} to={`/my-events/${game.id}`} state={{ from }}>
            <span>Деталі</span>
            <ChevronRight size={18} aria-hidden="true" />
        </Link>
    );
};
