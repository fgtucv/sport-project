// components/AuthLayoutComponent/AuthLayoutComponent.jsx
import { ContainerComponent } from '../../../../components/ContainerComponent/ContainerComponent.jsx';
import style from './AuthLayoutComponent.module.scss';

export const AuthLayoutComponent = ({ brand, children }) => {
  return (
    <section className={style.layout}>
      <ContainerComponent className={style.container}>
        {brand}
        {children}
      </ContainerComponent>
    </section>
  );
}