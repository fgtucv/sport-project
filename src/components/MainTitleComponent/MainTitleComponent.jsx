import style from "./MainTitleComponent.module.scss";

export const MainTitleComponent = ({text}) => {
    return <div className={style.div}>
        <h1 className={style.title}>{text.title}</h1>
        { text.subtitle && <p className={style.subtitle}>{text.subtitle}</p> }
    </div>
};