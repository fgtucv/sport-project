import { CircleAlert } from "lucide-react";
import { Link } from "react-router-dom";

import style from "./ErrorComponent.module.scss";

export function ErrorComponent({
    title = "Сталася помилка",
    error,
    onRetry,
    showHomeLink = false,
    compact = false,
}) {
    return (
        <div className={compact ? style.compact : style.panel}>
            <div className={style.message} role="alert">
                <span className={style.icon} aria-hidden="true">
                    <CircleAlert size={compact ? 18 : 26} />
                </span>
                <p className={style.title}>{title}</p>
                {!compact && onRetry && (
                    <p className={style.description}>
                        Перевірте з’єднання з інтернетом і спробуйте ще раз.
                        <br />
                        Якщо помилка повторюється, зайдіть трохи пізніше.
                    </p>
                )}
                {error && <p className={style.details}>Помилка: {error}</p>}
            </div>
            {(onRetry || showHomeLink) && (
                <div className={style.actions}>
                    {onRetry && (
                        <button className={style.retry} type="button" onClick={onRetry}>
                            Спробувати ще раз
                        </button>
                    )}
                    {showHomeLink && <Link className={style.home} to="/">На головну</Link>}
                </div>
            )}
        </div>
    );
}
