import { NavLink } from 'react-router-dom';

import {
    BotIconComponent,
    EmailIconComponent,
    GroupIconComponent,
    LanguageIconComponent,
    TelephoneIconComponent,
    MenuIconComponent,
    AddIconComponent,
    CalendarIconComponent,
    GameIconComponent,
    StatisticIconComponent
} from "../Icons/index.js";
import { ContainerComponent } from "../ContainerComponent/ContainerComponent.jsx";
import { LogoComponent } from "../LogoComponent/LogoComponent.jsx";
import style from "./FooterComponent.module.scss";

export const FooterComponent = () => {
    return (
        <footer className={style.footer}>
            <ContainerComponent>
                <ul className={style.footerNavList}>
                    <li className={style.footerNavItem}>
                        <NavLink
                            to="/"
                            className={({ isActive }) => isActive ? style.active : ''}
                        >
                            <GameIconComponent className={style.footerNavIcon} />
                        </NavLink>
                    </li>
                    <li className={style.footerNavItem}>
                        <NavLink
                            to="/my-events"
                            className={({ isActive }) => isActive ? style.active : ''}
                        >
                            <CalendarIconComponent className={style.footerNavIcon} />
                        </NavLink>
                    </li>
                    <li className={style.footerNavItem}>
                        <NavLink
                            to="/create-event"
                            className={({ isActive }) => isActive ? style.active : ''}
                        >
                            <AddIconComponent className={style.footerNavIcon} />
                        </NavLink>
                    </li>
                    <li className={style.footerNavItem}>
                        <NavLink
                            to="/statistic"
                            className={({ isActive }) => isActive ? style.active : ''}
                        >
                            <StatisticIconComponent className={style.footerNavIcon} />
                        </NavLink>
                    </li>
                    <li className={style.footerNavItem}>
                        <NavLink
                            to="/menu"
                            className={({ isActive }) => isActive ? style.active : ''}
                        >
                            <MenuIconComponent className={style.footerNavIcon} />
                        </NavLink>
                    </li>
                </ul>

                <div className={style.footerTopDiv}>
                    <div>
                        <LogoComponent />
                        <p className={style.footerText}>
                            Ваш надійний супутник у світі паделу
                            та тенісу. Керуйте матчами,
                            відстежуйте статистику та знаходьте
                            партнерів легко.
                        </p>
                    </div>

                    <ul className={style.footerInfoList}>
                        <li className={style.footerInfoItem}>
                            <h2 className={style.footerInfoTitle}>КОНТАКТИ</h2>
                            <ul className={style.footerContactList}>
                                <li className={style.footerContactItem}>
                                    <TelephoneIconComponent className={style.footerContactIcon} />
                                    <a href="tel:+34000000000" className={style.footerContactSpan}>
                                        +34 000 000 000
                                    </a>
                                </li>
                                <li className={style.footerContactItem}>
                                    <EmailIconComponent className={style.footerContactIcon} />
                                    <a href="mailto:support@padelpulse.com" className={style.footerContactSpan}>
                                        support@padelpulse.com
                                    </a>
                                </li>
                            </ul>
                        </li>

                        <li className={style.footerInfoItem}>
                            <h2 className={style.footerInfoTitle}>СОЦМЕРЕЖІ</h2>
                            <ul className={style.footerContactList}>
                                <li className={style.footerContactItem}>
                                    <BotIconComponent className={style.footerContactIcon} />
                                    <a href="https://t.me" target="_blank" rel="noreferrer" className={style.footerContactSpan}>
                                        Telegram Group
                                    </a>
                                </li>
                                <li className={style.footerContactItem}>
                                    <GroupIconComponent className={style.footerContactIcon} />
                                    <a href="https://t.me" target="_blank" rel="noreferrer" className={style.footerContactSpan}>
                                        Telegram Bot
                                    </a>
                                </li>
                            </ul>
                        </li>

                        <li className={style.footerInfoItem}>
                            <h2 className={style.footerInfoTitle}>ПОСИЛАННЯ</h2>
                            <ul className={style.footerContactList}>
                                <li className={style.footerContactItem}>
                                    <NavLink to="/terms" className={style.footerContactSpan}>
                                        Умови використання
                                    </NavLink>
                                </li>
                                <li className={style.footerContactItem}>
                                    <NavLink to="/privacy" className={style.footerContactSpan}>
                                        Політика конфіденційності
                                    </NavLink>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>

                <div className={style.footerBottomDiv}>
                    <h4 className={style.footerSecurityText}>© 2023 PadelPulse. Всі права захищені.</h4>
                    <span className={style.footerLanguage}>
                        <LanguageIconComponent className={style.footerLanguageIcon} />
                        Українська
                    </span>
                </div>
            </ContainerComponent>
        </footer>
    );
};