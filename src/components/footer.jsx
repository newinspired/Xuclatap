import "../style/footer.scss";
import { Link } from "react-router-dom";
import MusicToggle from "./music-toggle.jsx";

const Footer = () => {
  return (
    <footer className="site-footer">
      
      <div className="footer-introduction">
        <p>
          Venez avec nous, sans attendre, en utilisant nos recettes,
          participer à la légende du vinaigre et vivre nos évènements !
        </p>

        <p>
          Au plaisir de vous faire rencontrer nos Maîtres Vinaigriers
          et de répondre à vos attentes.
        </p>

        <p className="signature">
          Jean-Luc Vicens <br />
          <span>
            Président et <em>Gran Animador</em> de la Confrérie des Grands Vinaigres Xuclatap
          </span>
        </p>
        <div className="white-separator"></div>
      </div>


      <div className="footer-legal">
        <p>
          Association œnogastronomique — Pyrénées-Orientales <br />
        </p>
        <p>
          © {new Date().getFullYear()} Confrérie des Grands Vinaigres Xuclatap
        </p>
      </div>

      <MusicToggle />

    </footer>
  );
};

export default Footer;
