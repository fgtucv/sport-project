import { LoadingComponent } from "../../../../components/LoadingComponent/LoadingComponent.jsx";
import { ErrorComponent } from "../../../../components/ErrorComponent/ErrorComponent.jsx";

import { useDispatch, useSelector } from "react-redux";

import { getPastGamesThunk } from "../../../../redux/games/operations.js";
import {
    selectPastGames,
    selectPastStatus,
    selectPastError
} from "../../../../redux/games/selectors.js";
import { selectUserId } from "../../../../redux/auth/selectors.js"

import { MainTitleComponent } from "../../../../components/MainTitleComponent/MainTitleComponent.jsx";
import { NoDataComponent } from "../../../../components/NoDataComponent/NoDataComponent.jsx";
import { EventFilterComponent } from "../../components/EventFilterComponent/EventFilterComponent.jsx";
import { MyEventItemComponent } from "../../components/MyEventItemComponent/MyEventItemComponent.jsx";

import { TEXT_DATA } from "./MyGamesPage.constants.js";

import style from "./MyGamesPage.module.scss";

export default function MyGamesPage() {
    const dispatch = useDispatch();

    const userId = useSelector(selectUserId);
    const games = useSelector(selectPastGames);
    const status = useSelector(selectPastStatus);
    const error = useSelector(selectPastError);

    return (
        <section className={style.myEvent}>
            <MainTitleComponent text={TEXT_DATA} />
            <EventFilterComponent />
            <section className={style.listRegion} aria-label="Список подій">
                {(status === "idle" || status === "loading") && <LoadingComponent title="Завантажуємо ваші події…" />}
                {status === "failed" && (
                    <ErrorComponent
                        title="Не вдалося завантажити події"
                        error={error}
                        onRetry={() => dispatch(getPastGamesThunk(userId))}
                        showHomeLink
                    />
                )}
                {status === "succeeded" && (
                    games.length > 0 ? (
                        <ul className={style.myEventGames}>
                            {games.map((obj) => <MyEventItemComponent key={obj.id} obj={obj} />)}
                        </ul>
                    ) : <NoDataComponent />
                )}
            </section>
        </section>
    );
};
