import style from './FormFieldComponent.module.scss';

export const FormFieldComponent = ({ label, id, value, onChange, ...inputProps }) => {
  return (
    <div className={style.field}>
      <label className={style.label} htmlFor={id}>{label}</label>
      <input className={style.input} value={value} id={id} {...inputProps} onChange={onChange} />
    </div>
  );
}