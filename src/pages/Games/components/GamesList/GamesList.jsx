import { GameCard } from "../GameCard/GameCard.jsx";
import style from "./GamesList.module.scss";

export const GamesList = ({ games }) => (
    <ul className={style.list}>
        { games.map(game => <GameCard key={game.id} game={game} />) }
    </ul>
);
