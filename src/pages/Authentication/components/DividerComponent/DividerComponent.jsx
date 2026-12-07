import style from './DividerComponent.module.scss';

export const DividerComponent = ({ children }) => {
  return (
    <div className={style.divider}>
      <span className={style.text}>{children}</span>
    </div>
  );
}