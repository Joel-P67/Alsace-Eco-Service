// FrontEnd\src\components\Header\Header.jsx

import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation/Navigation";
import "./Header.scss";

export default function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="logo">
          <img
            src={`${import.meta.env.BASE_URL}logo/Logo_Alsace_Eco_Service.png`}
            alt="Logo Alsace Eco Service"
            className="logo__image"
          />
        </Link>

        <Navigation />
      </div>
    </header>
  );
}