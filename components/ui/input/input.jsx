import styles from './input.module.css';

export function Input({ label = '', name = '', active, ...inputProps }) {
  return (
    <div className={styles.input__container}>
      <input placeholder='' name={name} id={name} type='text' {...inputProps} />
      <label htmlFor={name}>{label}</label>
    </div>
  );
}
