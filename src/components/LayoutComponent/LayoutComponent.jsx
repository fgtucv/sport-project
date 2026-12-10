import { Outlet } from "react-router-dom";

import { HeaderComponent } from "../HeaderComponent/HeaderComponent.jsx";
import { FooterComponent } from "../FooterComponent/FooterComponent.jsx";

export const LayoutComponent = () => (
    <>
        <HeaderComponent />
        <main>
            <Outlet />
        </main>
        <FooterComponent />
    </>
);
