import style from "./ContainerComponent.module.scss";

export const ContainerComponent = ({ children }) => {
    return (
        <div className={style.container}>
            {children}
        </div>
    )
}