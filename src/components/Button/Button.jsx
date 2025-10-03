import styles from "./Button.module.css";

export const Button = ({
  children,
  onClick,
  variant = "primary",
  disabled,
}) => {
  const variantClass =
    variant === "primary" ? styles.buttonPrimary : styles.buttonSeconday;
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${styles.button} ${variantClass}`}
    >
      {children}
    </button>
  );
};
