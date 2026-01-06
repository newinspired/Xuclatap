import "../style/header.scss";
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";

const Header = () => {
  const titleRef = useRef(null);

  useEffect(() => {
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
  }, []);

  return (
    <>
      {/* HERO SPACE */}
      <div className="hero-space">
        <h1 ref={titleRef} className="hero-title">
          XUCLATAP
        </h1>
      </div>

      {/* HEADER NORMAL */}
      <header className="site-header">
        <div className="container-header">
          <h2>CONFRERIE DES GRANDS VINAIGRES</h2>

          <nav className="container-nav">
            <Link to="/">Accueil</Link>
            <Link to="/histoire">Les mystères du vinaigre</Link>
            <Link to="/bibliotheque">Bibliothèque de recettes</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
