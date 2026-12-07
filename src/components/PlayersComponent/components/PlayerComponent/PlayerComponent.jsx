import { useEffect, useState } from "react";

import style from "./PlayerComponent.module.scss";

export const PlayerComponent = ({ player }) => {
    const [avatarError, setAvatarError] = useState(false);

    const avatarUrl = player?.profiles?.avatar_url;

    useEffect(() => {
        setAvatarError(false);
    }, [avatarUrl]);

    if (player === "loading") {
        return <li className={`${style.player} ${style.skeletonLoader}`}></li>;
    }

    const getInitiales = (firstName = "", lastName = "") => {
        const firstInitial = firstName.trim().charAt(0);
        const lastInitial = lastName?.trim()?.charAt(0) || "";

        return `${firstInitial}${lastInitial}`.toUpperCase();
    };

    const initiales = getInitiales(
        player?.profiles?.first_name,
        player?.profiles?.last_name
    );

    const showInitiales = !avatarUrl || avatarError;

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