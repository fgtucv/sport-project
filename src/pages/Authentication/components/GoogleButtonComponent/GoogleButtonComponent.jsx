import { FcGoogle } from 'react-icons/fc';
import style from './GoogleButtonComponent.module.scss';

export const GoogleButtonComponent =({ onClick }) => {
  return (
    <button className={style.btn} type="button" onClick={onClick}>
      <FcGoogle className={style.icon} />
      Google
    </button>
  );
}