import style from './CheckboxComponent.module.scss';

export const CheckboxComponent = ({ id, label, ...inputProps }) => {
  return (
    <div className={style.checkbox}>
      <input className={style.input} id={id} type="checkbox" {...inputProps} />
      <label className={style.label} htmlFor={id}>{label}</label>
    </div>
  );
}