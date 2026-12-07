import { LoadingComponent } from "../../components/LoadingComponent/LoadingComponent.jsx";
import { ErrorComponent } from "../../components/ErrorComponent/ErrorComponent.jsx";
import { useEffect } from "react";

import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { getPastGamesThunk } from "../../redux/slices/gamesSlice/gamesThunks.js";
import {
    selectPastGames,
    selectPastStatus,
    selectPastError
} from "../../redux/slices/gamesSlice/selectors.js";

import { ContainerComponent } from "../../components/ContainerComponent/ContainerComponent.jsx";
import { MainTitleComponent } from "../../components/MainTitleComponent/MainTitleComponent.jsx";
import { NoDataComponent } from "../../components/NoDataComponent/NoDataComponent.jsx";
import { EventFilterComponent } from "./components/EventFilterComponent/EventFilterComponent.jsx";
import { MyEventItemComponent } from "./components/MyEventItemComponent/MyEventItemComponent.jsx";

import { TEXT_DATA } from "./MyEventPage.constants.js";

import style from "./MyEventPage.module.scss";

export default function MyEventPage() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const session = useSelector((s) => s.auth.session);
    const initialized = useSelector((s) => s.auth.initialized);
    const games = useSelector(selectPastGames);
    const status = useSelector(selectPastStatus);
    const error = useSelector(selectPastError);

    useEffect(() => {
        if (!initialized) return;
        if (!session) {
            navigate('/login');
            return;
        }

        dispatch(getPastGamesThunk(session.user.id))
    }, [dispatch, initialized, navigate, session])

    return (
        <section className={style.myEvent}>
            <ContainerComponent>
                <MainTitleComponent text={TEXT_DATA} />
                <EventFilterComponent />
                <section className={style.listRegion} aria-label="Список подій">
                    {(!initialized || (session && (status === "idle" || status === "loading"))) && <LoadingComponent title="Завантажуємо ваші події…" />}
                    {session && status === "failed" && (
                        <ErrorComponent
                            title="Не вдалося завантажити події"
                            error={error}
                            onRetry={() => dispatch(getPastGamesThunk(session.user.id))}
                            showHomeLink
                        />
                    )}
                    {session && status === "succeeded" && (
                        games.length > 0 ? (
                            <ul className={style.myEventGames}>
                                {games.map((obj) => <MyEventItemComponent key={obj.id} obj={obj} />)}
                            </ul>
                        ) : <NoDataComponent />
                    )}
                </section>
            </ContainerComponent>
        </section >
    );
};
