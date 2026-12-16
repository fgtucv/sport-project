import { useDispatch, useSelector } from "react-redux";

import { setFilterAction } from "../../../../redux/games/slice.js";
import { selectUpcomingFilters } from "../../../../redux/games/selectors.js";

import style from "./SportFiltersButtons.module.scss";

export const SportFiltersButtons = ({ filtersTypes }) => {
    const dispatch = useDispatch();

    const sport = useSelector(selectUpcomingFilters).sport;

    console.log(sport)

    return (
        <div className={style.filterButtons} role="group" aria-label="Вид спорту">
            {filtersTypes.map((item) => (
                <button
                    key={item.value}
                    type="button"
                    className={`${style.filterBtn} ${sport === item.value ? style.filterBtnActive : ""}`}
                    aria-pressed={sport === item.value}
                    onClick={() => dispatch(setFilterAction({filter: 'sport', value: item.value}))}
                >
                    {item.label}
                </button>
            ))}
        </div>
    )
};