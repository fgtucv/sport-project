// pages/LoginPage.jsx
import { AuthLayoutComponent } from '../../components/AuthLayoutComponent/AuthLayoutComponent.jsx';
import { BrandPanelComponent } from '../../components/BrandPanelComponent/BrandPanelComponent.jsx';
import { LoginFormComponent } from '../../components/LoginFormComponent/LoginFormComponent.jsx';

export default function LoginPage() {
    return (
        <AuthLayoutComponent
            brand={
                <BrandPanelComponent
                    title="Грай. Змагайся."
                    accent="Перемагай."
                    text="Усі ваші матчі, події та статистика — в одному місці."
                />
            }
        >
            <LoginFormComponent />
        </AuthLayoutComponent>
    );
}