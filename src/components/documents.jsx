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
          <p>
            "Avec du vieux on fait du neuf"
          </p>
          <a  href="/documents/edito-1-2026.pdf" target="_blank" className="document-card__link">
            📄 Télécharger l’édito 2026 (PDF)
          </a>
        </article>

        {/* Magazine */}
        <article className="document-card">
          <h3>Magazine de la Confrérie</h3>
          <p>
            Publication officielle regroupant articles et actualités de la Confrérie.
          </p>
          <a href="/documents/Magazine-le vinaigre-en-sa-lumière.pdf" target="_blank" className="document-card__link">
            📄 Télécharger le magazine (PDF)
          </a>
        </article>

      </div>
      <div className="separator"></div>
    </section>
  );
};

export default Documents;
   
