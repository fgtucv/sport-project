import { NavLink } from 'react-router-dom';
import { Inbox, Plus, Search } from "lucide-react";

import style from "./NoDataComponent.module.scss";

export const NoDataComponent = () => {
    return (
        <div className={style.noData}>
            <span className={style.noDataIconWrapper}>
                <Inbox size={32} color="#0058BE"/>
            </span>

            <h2 className={style.noDataTitle}>Поки що немає ігор</h2>

            <p className={style.noDataText}>
                Ви ще не брали участі у матчах та не створювали
                чернеток. Приєднуйтесь до відкритих ігор спільноти або
                створіть власну першу гру!
            </p>

            <div className={style.noDataActions}>
                <NavLink to="/create-event" className={`${style.noDataButton} ${style.primaryBtn}`} type="button">
                    Створити гру
                    <Plus size="1em" className={style.buttonIcon} />
                </NavLink>

                <NavLink to="/" className={`${style.noDataButton} ${style.secondaryBtn}`} type="button">
                    Знайти відкриті ігри
                    <Search size="1em" className={style.buttonIcon} />
                </NavLink>
            </div>
        </div>
    );
};