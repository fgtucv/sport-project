import { StatHeaderComponent } from "../StatHeaderComponent/StatHeaderComponent.jsx";

import cardStyle from "../../StatisticPage.module.scss";
import style from "./UserComparisonCardComponent.module.scss";

const dotClassNames = {
    win: cardStyle.winDot,
    draw: cardStyle.drawDot,
    loss: cardStyle.lossDot,
};

export const UserComparisonCardComponent = ({ title, users, isPositive }) => {
    const badgeClassName = isPositive ? cardStyle.badgePositive : cardStyle.badgeNegative;

    return (
        <article className={cardStyle.card}>
            <StatHeaderComponent titel={title}/>

            <ul className={style.userList}>
                {users.map((user) => (
                    <li key={user.name} className={style.userItem}>
                        <img src={user.avatarUrl} alt={user.alt} className={style.avatarImg} />
                        <div className={style.userDetails}>
                            <span className={style.userName}>{user.username}</span>
                            <span className={style.userSubtext}>{user.recordStr}</span>
                        </div>
                        <span className={style.statusDots}>
                            {user.recentForm.map((dot, index) => (
                                <span key={`${user.name}-${index}`} className={`${cardStyle.dot} ${dotClassNames[dot]}`} />
                            ))}
                        </span>
                        <span className={`${cardStyle.badge} ${badgeClassName}`}>{user.winRatePercentage}%</span>
                    </li>
                ))}
            </ul>
        </article>
    );
};
