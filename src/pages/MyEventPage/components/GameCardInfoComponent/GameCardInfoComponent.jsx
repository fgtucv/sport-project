import { MapPin } from "lucide-react";

import style from "./GameCardInfoComponent.module.scss";

export const GameCardInfoComponent = ({ dateTime, dateTimeISO, duration, price, location }) => {
    return (
        <div className={style.info}>
            <div className={style.row}>
                <time dateTime={dateTimeISO} className={style.dateTime}>
                    {dateTime} • {duration}
                </time>
                <span className={style.price}>{price}</span>
            </div>
            <p className={style.location}>
                <MapPin size={14} />
                <span>{location}</span>
            </p>
        </div>
    );
};
