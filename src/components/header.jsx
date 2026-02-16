import "../style/header.scss";
import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";

const Header = ({ animateTitle = false }) => {
  const titleRef = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isDesktop = window.matchMedia("(min-width: 768px)").matches;

 useEffect(() => {
  if (!isHome) return;

  const mediaQuery = window.matchMedia("(min-width: 768px)");
  if (!mediaQuery.matches) return;

  const handleScroll = () => {
    const scrollY = window.scrollY;

    const scale = Math.max(0.4, 1 - scrollY / 600);
    const translateY = Math.min(scrollY * 0.1, 180);
    const opacity = scrollY > 650 ? 0 : 1;

    if (titleRef.current) {
      titleRef.current.style.transform = `
        translateX(-50%)
        translateY(${translateY}px)
        scale(${scale})
      `;
      titleRef.current.style.opacity = opacity;
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, [isHome]);

  return (
    <>
      {isHome && isDesktop && (
        <div className="hero-space">
          <h1 ref={titleRef} className="hero-title">
            XUCLATAP
          </h1>
        </div>
      )}

      {isHome && !isDesktop && (
        <div className="hero-space">
          <h1 className="hero-title static-title">
            XUCLATAP
          </h1>
        </div>
      )}

    {/* Titre normal sur les autres pages */}
    {!isHome && (
      <div className="hero-space">
        <h1 className="hero-title static-title">
          XUCLATAP
        </h1>
      </div>
    )}

      {/* HEADER NORMAL */}
      <header className="site-header">
        <div className="container-header">
          <h2>CONFRERIE DES GRANDS VINAIGRES</h2>

          <nav className="container-nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Accueil
            </NavLink>

            <NavLink
              to="/histoire"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Les mystères du vinaigre
            </NavLink>

            <NavLink
              to="/vinaigrier"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Les Maîtres Vinaigriers
            </NavLink>

            <NavLink
              to="/bibliotheque"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Bibliothèque de recettes
            </NavLink>

            <NavLink
              to="/evenement"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Événements
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
