import { useEffect, useState } from "react";

import { useInitiales } from "../../../../hooks/useInitiales.jsx"

import style from "./PlayerComponent.module.scss";

export const PlayerComponent = ({ player }) => {
    const [avatarError, setAvatarError] = useState(false);

    const avatarUrl = player?.profiles?.avatar_url;
    const showInitiales = !avatarUrl || avatarError;
    const initiales = useInitiales({
        firstNmae: player?.profiles?.first_name,
        lastname: player?.profiles?.last_name
    });

    useEffect(() => {
        setAvatarError(false);
    }, [avatarUrl]);

    if (player === "loading") {
        return <li className={`${style.player} ${style.skeletonLoader}`}></li>;
    }

    return (
        <li className={style.player}>
            {showInitiales ? (
                <span
                    className={`${style.playerAvatar} ${style.playerAvatarFallback}`}
                    aria-label={`Гравець: ${player?.profiles?.nickname ?? initiales}`}
                >
                    {initiales}
                </span>
            ) : (
                <img
                    className={style.playerAvatar}
                    src={avatarUrl}
                    alt={`Гравець: ${player?.profiles?.nickname}`}
                    onError={() => setAvatarError(true)}
                />
            )}
        </li>
    );
};