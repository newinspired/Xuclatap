import "../style/header.scss";
import { Link } from "react-router-dom";

const Header = () => {
    return (        
        <header>
            <div className="container-header">
                <div className="container-title">
                    <h1>XUCLATAP</h1>
                    <h2>CONFRERIE DES GRANDS VINAIGRES</h2>
                </div>
                <div className="container-nav">
                    <Link to="/">Accueil</Link>
                    <Link to="/histoire">Les mystères du vinaigre</Link>
                    <Link to="/bibliotheque">Bibliothèque de recettes</Link>
                    <Link to="/contact">Contact</Link>
                </div>
            </div>
        </header>
    );
}

export default Header;