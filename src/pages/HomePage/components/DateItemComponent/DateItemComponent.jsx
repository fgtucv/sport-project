import style from "./DateItemComponent.module.scss";

export const DateItemComponent = ({ day }) => {
    return (
        <li
            className={`${style.dateItem} ${day.isSelected ? style.activeDay : ""}`}
            aria-current={day.isSelected ? "date" : undefined}
        >
            <span className={style.dayOfWeek}>{day.dayOfWeek}</span>
            <span className={style.dayNumber}>{day.dayNumber}</span>
        </li>
    );
};
