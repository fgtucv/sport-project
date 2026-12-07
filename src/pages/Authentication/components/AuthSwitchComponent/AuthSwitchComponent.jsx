import { Link } from 'react-router-dom';

import style from './AuthSwitchComponent.module.scss';

export const AuthSwitchComponent = ({ text, linkText, href }) => {
  return (
    <p className={style.switch}>
      {text}{' '}
      <Link className={style.link} to={href}>{linkText}</Link>
    </p>
  );
}