import '../style/documents.scss';

const Documents = () => {
  return (
    <section className="documents">
    <h2>Publications & documents officiels</h2>
      <div className="separator"></div>
      <div className="documents__header">
        <p>
          Retrouvez ici les documents officiels et les publications de la Confrérie
          des Grands Vinaigres Xuclatap.
        </p>
      </div>

      <div className="documents__grid">

        {/* Édito 2026 */}
        <article className="document-card">
          <h3>Édito 2026</h3>
          <a  href="/documents/edito-1-2026.pdf" target="_blank" className="document-card__link">
            📄 Télécharger l’édito 2026 (PDF)
          </a>
        </article>

        {/* Magazine */}
        <article className="document-card">
          <h3>Magazine de la Confrérie</h3>
          <a href="/documents/Magazine-le vinaigre-en-sa-lumière.pdf" target="_blank" className="document-card__link">
            📄 Télécharger le magazine (PDF)
          </a>
        </article>

        <article className="document-card">
          <h3>Cahier des charges</h3>
          <a href="/documents/1CX-cdc-officiel.pdf" target="_blank" className="document-card__link">
            📄 Télécharger le CDC (PDF)
          </a>
        </article>

        <article className="document-card">
          <h3>La charte officielle</h3>
          <a href="/documents/2CX-charte-officielle.pdf" target="_blank" className="document-card__link">
            📄 Télécharger la charte (PDF)
          </a>
        </article>

        <article className="document-card">
          <h3>L'affiche</h3>
          <a href="/documents/3CX-affiche-exemple.pdf" target="_blank" className="document-card__link">
            📄 Télécharger l' affiche (PDF)
          </a>
        </article>

      </div>
      <div className="separator"></div>
    </section>
  );
};

export default Documents;
   
