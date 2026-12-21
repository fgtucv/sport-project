import style from "./GameStatusBadge.module.scss";

export const GameStatusBadge = ({ full }) => (
    <span className={full ? style.ready : style.waiting}>
        {full ? "Відбудеться" : "Очікує гравців"}
    </span>
);
