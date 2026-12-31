import { ContainerComponent } from "../../components/ContainerComponent/ContainerComponent.jsx";

import style from "./LoadingPage.module.scss";

export function LoadingPage({ title = "Завантаження...", text = "Зачекайте, ми готуємо ваші матчі та статистику" }) {
    return (
        <section className={style.loading} role="status" aria-live="polite">
            <ContainerComponent>
                <div className={style.spinnerWrap} aria-hidden="true">
                    <div className={style.ring} />
                    <div className={style.ball}>
                        <span className={style.seamLeft} />
                        <span className={style.seamRight} />
                    </div>
                    <span className={style.dot} />
                </div>

                <h1 className={style.title}>{title}</h1>
                <p className={style.text}>{text}</p>

                <div className={style.progress} aria-hidden="true">
                    <div className={style.progressBar} />
                </div>
            </ContainerComponent>
            <p className={style.copyright}>© {new Date().getFullYear()} Sport Project. Усі права захищено.</p>
        </section>
    );
}
