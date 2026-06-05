import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { getMenuData } from "./menuData";
import "./Navigation.scss";

const DESKTOP_BREAKPOINT = 1024;

export default function Navigation({ user }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigationRef = useRef(null);
  const submenuRef = useRef(null);

  const menuData = getMenuData(user);

  const isDesktop =
    typeof window !== "undefined" &&
    window.innerWidth >= DESKTOP_BREAKPOINT;

  const toggleMenu = (label) => {
    setOpenMenu((prev) => (prev === label ? null : label));
  };

  const closeAll = () => {
    setOpenMenu(null);
    setIsMobileOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= DESKTOP_BREAKPOINT) {
        setIsMobileOpen(false);
        setOpenMenu(null);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const clickedInNavigation =
        navigationRef.current?.contains(event.target);

      const clickedInSubmenu =
        submenuRef.current?.contains(event.target);

      if (!clickedInNavigation && !clickedInSubmenu) {
        closeAll();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const activeSubmenu = menuData.find((m) => m.label === openMenu);

  return (
    <nav className="navigation" ref={navigationRef}>
      <button
        type="button"
        className="navigation__burger"
        onClick={() => setIsMobileOpen((v) => !v)}
        aria-expanded={isMobileOpen}
      >
        ☰
      </button>

      <ul className={`menu ${isMobileOpen ? "menu--open" : ""}`}>
        {menuData.map((menu) => (
          <li key={menu.label} className="menu__item">
            {!menu.items ? (
              <Link to={menu.to} className="menu__link" onClick={closeAll}>
                {menu.label}
              </Link>
            ) : (
              <>
                <button
                  type="button"
                  className="menu__button"
                  onClick={() => toggleMenu(menu.label)}
                  aria-expanded={openMenu === menu.label}
                >
                  {menu.label}
                </button>

                {/* MOBILE : INLINE */}
                {!isDesktop && openMenu === menu.label && (
                  <ul className="submenu submenu--mobile">
                    {menu.items.map((item) => (
                      <li key={item.to} className="submenu__item">
                        <Link
                          to={item.to}
                          className="submenu__link"
                          onClick={closeAll}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </li>
        ))}
      </ul>

      {/* DESKTOP : OVERLAY */}
      {isDesktop &&
        activeSubmenu?.items &&
        createPortal(
          <ul
            ref={submenuRef}
            className="submenu submenu--desktop submenu--open"
          >
            {activeSubmenu.items.map((item) => (
              <li key={item.to} className="submenu__item">
                <Link
                  to={item.to}
                  className="submenu__link"
                  onClick={closeAll}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>,
          document.body
        )}
    </nav>
  );
}