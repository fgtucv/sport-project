import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";

import { LoadingPage } from "../../pages/LoadingPage/LoadingPage.jsx";
import style from "./SignOutLoader.module.scss";

export function SignOutLoader() {
    const dialogRef = useRef(null);

    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    return createPortal(
        <dialog ref={dialogRef} className={style.overlay} aria-label="Вихід з акаунта"
            onCancel={(event) => event.preventDefault()}>
            <LoadingPage title="Виходимо з акаунта…" text="Зачекайте, поки завершиться сеанс." />
        </dialog>,
        document.body
    );
}
