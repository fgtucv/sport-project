// pages/RegisterPage.jsx
import { AuthLayoutComponent } from '../../components/AuthLayoutComponent/AuthLayoutComponent.jsx';
import { BrandPanelComponent } from '../../components/BrandPanelComponent/BrandPanelComponent.jsx';
import { RegisterFormComponent } from '../../components/RegisterFormComponent/RegisterFormComponent.jsx';

export default function RegisterPage () {
  return (
    <AuthLayoutComponent
      brand={
        <BrandPanelComponent
          title="Твоя команда"
          accent="чекає на корті."
          text="Створіть акаунт і знаходьте ігри поруч за хвилину."
        />
      }
    >
      <RegisterFormComponent />
    </AuthLayoutComponent>
  );
}