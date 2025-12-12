import "../style/header.scss";


const Header = () => {
    return (        
        <header>
            <div className="container-header">
                <div className="container-title">
                    <h1>XUCLATAP</h1>
                    <h2>CONFRERIE DES GRANDS VINAIGRES</h2>
                </div>
                <div className="container-nav">
                    <nav>Accueil</nav>
                    <nav>Les mystères du vinaigre</nav>
                    <nav>Bibliothèque de recettes</nav>
                    <nav>Contact</nav>
                </div>
            </div>
        </header>
    );
}

export default Header;