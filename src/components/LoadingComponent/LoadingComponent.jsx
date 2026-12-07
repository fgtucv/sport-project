import style from "./LoadingComponent.module.scss";

export function LoadingComponent({ title = "Завантаження…", compact = false }) {
    return (
        <div className={compact ? style.compact : style.panel} role="status">
            <span className={style.spinner} aria-hidden="true" />
            <p className={style.title}>{title}</p>
            {!compact && <p className={style.description}>Це займе кілька секунд</p>}
        </div>
    );
}
