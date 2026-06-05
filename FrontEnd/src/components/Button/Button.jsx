// FrontEnd/src/components/Button/Button.jsx

import { Link } from "react-router-dom";
import "./Button.scss";

export default function Button({
  children,
  type = "button",
  onClick,
  to,
  variant = "primary",
}) {
  if (to) {
    return (
      <Link to={to} className={`button button--${variant}`}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={`button button--${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}