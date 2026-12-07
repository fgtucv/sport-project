import { Link } from "react-router-dom";
import { LogoIconComponent } from "../Icons/index.js";
import style from "./LogoComponent.module.scss";

export const LogoComponent = () => {
  return (
    <Link to="/" className={style.logo}>
      <LogoIconComponent className={style.icon} />
      <div className={style.textWrapper}>
        <h2 className={style.title}>Padel UA España</h2>
        <h4 className={style.subtitle}>
          <span className={style.blueText}>UKRAINIAN</span>{" "}
          <span className={style.goldText}>COMMUNITY</span>
        </h4>
      </div>
    </Link>
  );
};