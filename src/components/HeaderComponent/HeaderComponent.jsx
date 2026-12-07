import { useSelector } from 'react-redux';
// import { BiTennisBall, BiCalendar, BiPlusCircle, BiStats } from "react-icons/bi";

import { ContainerComponent } from "../ContainerComponent/ContainerComponent.jsx";
import { LogoComponent } from "../LogoComponent/LogoComponent.jsx";

import { NavListComponent } from './components/NavListComponent/NavListComponent.jsx';
import { AuthLeftBlockComponent } from './components/AuthLeftBlockComponent/AuthLeftBlockComponent.jsx';
import { NotAuthLeftBlockComponent } from './components/NotAuthLeftBlockComponent/NotAuthLeftBlockComponent.jsx';

import style from "./HeaderComponent.module.scss";

export const HeaderComponent = () => {
    const isAuth = useSelector((state) => !!state.auth.session)

    return (
        <header className={style.header}>
            <ContainerComponent>
                <h1 className={style.headerPageName}>Статистика</h1>
                <LogoComponent />

                <NavListComponent />

                {isAuth ? <AuthLeftBlockComponent /> : <NotAuthLeftBlockComponent />}
            </ContainerComponent>
        </header>
    );
};