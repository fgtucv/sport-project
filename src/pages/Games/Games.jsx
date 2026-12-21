import { Outlet } from "react-router-dom";

import { ContainerComponent } from "../../components/ContainerComponent/ContainerComponent.jsx";

export default function Games() {
    return (
        <ContainerComponent>
            <Outlet />
        </ContainerComponent>
    );
}
