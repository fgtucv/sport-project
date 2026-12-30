import style from "./Player.module.scss";

export function Player({ player, hostId, userId }) {
    const { user_id, profiles } = player;
    const host = user_id === hostId;
    const name = [profiles?.first_name, profiles?.last_name].filter(Boolean).join(" ")
        || profiles?.nickname || (host ? "Організатор" : "Гравець");

    return (
        <li className={style.player}>
            <span className={style.avatar} aria-hidden="true">
                {profiles?.avatar_url ? <img src={profiles.avatar_url} alt="" /> : name[0].toUpperCase()}
            </span>
            <div>
                <strong>{user_id === userId ? "Ви" : name}</strong>
                <p>{host ? "Організатор гри" : "Учасник"}</p>
            </div>
        </li>
    );
}
