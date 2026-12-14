import { LogIn } from 'lucide-react';
import style from './GoogleButtonComponent.module.scss';

export const GoogleButtonComponent =({ onClick }) => {
  return (
    <button className={style.btn} type="button" onClick={onClick}>
      <LogIn size={20} />
      Google
    </button>
  );
}