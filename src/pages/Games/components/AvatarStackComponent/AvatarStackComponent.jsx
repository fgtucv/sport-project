import userNotfound from "../../../../assets/userNotFound.svg";

import style from "./AvatarStackComponent.module.scss";

// [{ nickname, avatarUrl }]
export const AvatarStackComponent = ({ players = [] }) => {
    // console.log(players)
    return (
        <div className={style.stack}>
            {players.map(({ profiles: player }, index) => (
                <img
                    key={`${player.nickname}-${index}`}
                    src={player.avatar_url || userNotfound}
                    alt={player.nickname}
                    className={style.avatar}
                />
            ))}
        </div>
    );
};
