import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import { HeaderComponent } from "../HeaderComponent/HeaderComponent.jsx";
import { FooterComponent } from "../FooterComponent/FooterComponent.jsx";
import { LoadingPage } from "../../pages/LoadingPage/LoadingPage.jsx";

export const LayoutComponent = () => (
    <>
        <HeaderComponent />
        <main>
            <Suspense fallback={<LoadingPage />}>
                <Outlet />
            </Suspense>
        </main>
        <FooterComponent />
    </>
);
