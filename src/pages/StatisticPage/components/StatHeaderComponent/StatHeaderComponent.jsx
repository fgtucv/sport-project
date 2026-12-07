import style from "./StatHeaderComponent.module.scss";

export const StatHeaderComponent = ({ titel, Icon, badge }) => {
    // console.log("Клас іконки:", style.cardIcon);
    return (
        <div className={style.cardHeader}>
            <h2 className={style.cardTitle}>{titel}</h2>
            {Icon ? <Icon size={22} color="#191C1E"/> : null}
            {badge === "yearToggle" ? <div className={style.yearToggle}>
                <button type="button" className={`${style.toggleBtn} ${style.active}`}>2026</button>
                <button type="button" className={style.toggleBtn}>2025</button>
            </div> : null}
        </div>
    )
}