import { createPortal } from "react-dom";
import style from "./Modal.module.scss";

export const Modal = ({ isOpen = false, title, message, buttons = [] }) => {
    if (!isOpen) return null;

    return createPortal(
        <div className={style.overlay}>
            <div className={style.dialog} role="dialog" aria-modal="true" aria-label={title}>
                <h2 className={style.title}>{title}</h2>
                <p className={style.message}>{message}</p>
                {buttons.length > 0 && (
                    <div className={style.actions}>
                        {buttons.map(({ text, action, type = "outline", disabled }) => (
                            <button
                                key={text}
                                type="button"
                                data-variant={type}
                                className={style.button}
                                onClick={action}
                                disabled={disabled}
                            >
                                {text}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>,
        document.getElementById("modal")
    );
};
