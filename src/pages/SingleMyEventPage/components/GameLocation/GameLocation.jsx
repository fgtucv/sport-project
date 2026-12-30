import { ArrowUpRight } from "lucide-react";
import style from "./GameLocation.module.scss";

export function GameLocation({ game }) {
    const mapUrl = /^https?:\/\//i.test(game.location_url)
        ? game.location_url
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(game.location)}`;

    return (
        <section>
            <h2>Локація</h2>
            <strong>{game.location}</strong>
            <a className={style.map} href={mapUrl} target="_blank" rel="noopener noreferrer">
                Відкрити на мапі <ArrowUpRight size={16} aria-hidden="true" />
            </a>
        </section>
    );
}
