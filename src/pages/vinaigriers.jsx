import "../style/vinaigriers.scss";
import vinaigriers from "../data/vinaigriers.json";

const Vinaigriers = () => {
  return (
    <main className="vinaigriers-page">

      <section className="vinaigriers-intro">
        <h2>Nos Maîtres Vinaigriers</h2>
        <div className="separator"></div>

        <p>
          Trouvez par la numérotation départementale, à proximité de chez vous,
          un <strong>Maître Vinaigrier</strong> engagé dans une production
          naturelle et traditionnelle prévue par la charte.
        </p>

        <p>
          Utilisation exclusive de la méthode orléanaise avec fermentation,
          exclusion de tout procédé non naturel, et en cas d’aromatisation,
          utilisation exclusive de la plante, de la fleur ou du fruit.
        </p>
      </section>

      <section className="vinaigriers-grid">
        {vinaigriers.map((v, index) => (
          <div className="vinaigrier-card" key={index}>

            <div className="vinaigrier-left">
              <div className="departement">{v.departement}</div>
              <h3>{v.nom}</h3>
            </div>

            <div className="vinaigrier-right">
              <h3>{v.entreprise}</h3>
              <p><strong>Adresse :</strong> {v.adresse}</p>
              <p><strong>Région :</strong> {v.region}</p>
              <p><strong>Téléphone :</strong> {v.telephone}</p>
              <p><strong>Email :</strong> {v.email}</p>
              <p><strong>Site web :</strong> <a href={v.site} target="_blank" rel="noopener noreferrer">{v.site}</a></p>
            </div>

          </div>
        ))}
      </section>

    </main>
  );
};

export default Vinaigriers;