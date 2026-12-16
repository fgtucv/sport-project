import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet } from "react-router-dom";

import { selectUserId } from "../../redux/auth/selectors.js";
import { getPastGamesThunk } from "../../redux/games/operations.js";
import { ContainerComponent } from "../../components/ContainerComponent/ContainerComponent.jsx";
import { GamesNavigation } from "./components/GamesNavigation/GamesNavigation.jsx";

export default function Games() {
    const dispatch = useDispatch();
    const userId = useSelector(selectUserId);

    useEffect(() => {
        if (userId) dispatch(getPastGamesThunk(userId));
    }, [dispatch, userId]);

    return (
        <ContainerComponent>
            <GamesNavigation />
            <Outlet />
        </ContainerComponent>
    );
}
