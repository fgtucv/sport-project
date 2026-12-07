import { SortedComponent } from "../../../../components/SortedComponent/SortedComponent.jsx";

import style from "./EventFilterComponent.module.scss";

// TODO: активний таб / перемикання — твоя логіка
const TABS = ["Всі", "Минулі", "Майбутні", "Чернетки"];

export const EventFilterComponent = () => {
    return (
        <div className={style.filter}>
            <ul className={style.types}>
                {TABS.map((tab, index) => (
                    <li
                        key={tab}
                        className={`${style.type} ${index === 0 ? style.activeType : ""}`}
                    >
                        {tab}
                    </li>
                ))}
            </ul>
            <SortedComponent />
        </div>
    );
};
