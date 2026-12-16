import style from "../../MatchPanelComponent.module.scss";

export const ScoreColumnComponent = ({ score = [], caption }) => (
    <div className={style.scoreColumn}>
        <div className={style.scoreList}>
            {score.map((set, index) => (
                <span key={`${set}-${index}`} className={style.scoreBox}>{set}</span>
            ))}
        </div>
        <span className={style.caption}>{caption}</span>
    </div>
);
