

import Header from "../components/header.jsx";
import "../style/home.scss";

import confreriesImg from "../assets/les-confreries.webp";

function Home() {
  return (
    <>
      <div className="container-first-section">
        <img src={confreriesImg} alt="Membres de confréries en grand apparat" />
        <p>Membres de la confrerie  en grand apparat</p>
      </div>

      <div className="container-second-section">
        <h2>Le vinaigre dans sa lumière</h2>
        <h3>Au travers de ce site internet, vous allez découvrir la confrérie Xuclatap, l’histoire des vinaigres, ses activités et ses accords mets-vins.</h3>
      </div>

      <div className="container-third-section">
        <h2>XUCLATAP, mot catalan qui se traduit par “suce bouchon”</h2>
        <p>
          La confrérie est la fille de l’association (Xuclatap, les amis du vins en Vallespir) fondée le 20 juillet 1997, avec l’ambition de faire découvrir les beautés œnologiques et d’encourager la fraternité entre les vignobles. 
          Au fil des années, l’enthousiasme partagé et l’arrivée de nouveaux passionnés ont renforcé cet esprit d’unité. C’est ainsi que l’association est devenue une véritable confrérie le dimanche 21 avril 2013, lors d’une cérémonie dans le massif du Canigou, à 1600 mètres d’altitude.
        </p>
        <div className="container-img-text">
          <img src={confreriesImg} alt="Membres de confréries en grand apparat" />
          <p>Notre vocation : valoriser le travail artisanal, traditionnel et naturel des maîtres vinaigriers, préserver la diversité des vinaigres de qualité, et mettre en avant un savoir-faire ancré dans le respect des produits et du terroir.</p>
        </div>
        <p>
          Fidèle à un esprit d’égalité et de proximité, la Confrérie place tous ses membres au même niveau, y compris son président, appelé Gran Animador plutôt que Grand Maître. Cette appellation reflète notre volonté de privilégier la convivialité, l’humilité et l’engagement collectif.
        </p>
      </div>

      <div className="container-fourth-section">
        <h2>Valoriser le travail artisanal et traditionnel des maîtres vinaigriers</h2>
        <p>Le vinaigre, ou plutôt les vinaigres, car différents comme leurs origines, s'intègrent harmonieusement à la grande cuisine ou sur la table, relèvent la qualité, et sont utilisés depuis toujours dans les domaines les plus variés à moindre coût.
          Dans toutes les régions, à la croisée des grands vins et de la grande gastronomie, les grands vinaigres sont à découvrir et à mettre en valeur.
          Chaque jour, dans un nouveau assemblage, la diversité gustative et les bienfaits pour la santé doivent être défendus contre l'uniformité et la précipitation industrielle. Le consommateur doit avoir envie de choisir un bon vinaigre comme il associe un bon vin à un plat. 
        </p>
      </div>

    </>
  );
}

export default Home;
