import styles from "./Stone.module.css";

export const Stone = ({ color }) => {
  const colorClass = color === "black" ? styles.stoneBlack : styles.stoneWhite;
  return <div className={`${styles.stone} ${colorClass}`} />;
};
