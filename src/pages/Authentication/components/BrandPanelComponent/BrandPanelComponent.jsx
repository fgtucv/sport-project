import { LogoComponent } from '../../../../components/LogoComponent/LogoComponent.jsx';

import style from './BrandPanelComponent.module.scss';

export const BrandPanelComponent = ({ title, accent, text }) => {
    return (
        <div className={style.brand}>
            <LogoComponent className={style.brandLogo} />
            <h1 className={style.brandTitle}>
                {title}
                <span className={style.brandAccent}>{accent}</span>
            </h1>
            <p className={style.brandText}>{text}</p>
            <span className={style.brandCopy}>© 2026 PadelHub. Усі права захищено.</span>
        </div>
    );
}