import "../style/home.scss";

import confreriesImg from "../assets/les-confreries.webp";
import banniereImg from "../assets/banniere-xuclatap.webp";
import intronisésImg from "../assets/intronises.webp";
import barriquesImg from "../assets/barriques.webp";
import canigouImg from "../assets/canigou.webp";
import degustationImg from "../assets/degustation.webp";
import tenuesImg from "../assets/tenues.webp";
import baieImg from "../assets/baie-de-paulilles.webp";

function Home() {
  return (
    <>
      <main className="home">

        <section className="part-zero">
          <img src={canigouImg} alt="Photo du Canigou"   fetchPriority="high" decoding="async"/>
          <div className="description-img">
            <p><strong>Le massif du Canigó (Pyrénées-Orientales)</strong> Lieu de naissance de la "Confrérie Xuclatap des grands vinaigres"</p>
          </div>
        </section>



        <section className="part-one">
          <div className="introduction-part-one">
            <h2>LE VINAIGRE DANS SA LUMIERE</h2>
            <div className="separator"></div>
            <p>
              <span className="tab"></span> Au travers de ce site Internet, vous allez découvrir la « Confrérie des Grands Vinaigres Xuclatap », la présentation de ses activités, les surprenants accords entre grande cuisine et grands vinaigres, ainsi que leurs caractéristiques historiques et scientifiques.
            </p>
          </div>

          <section className="sticky-section">
            <div className="sticky-image">
              <img src={banniereImg} alt="Vinaigre Xuclatap" />
            </div>

            <div className="scroll-content">
              <div className="scroll-img-first">
                <img src={intronisésImg} alt="Membres en apparat de la confrérie" />
                <p>"Chapitre d'intronisations dans le cloître"</p>
              </div>
              <div className="scroll-img-second">
                <img src={degustationImg} alt="Des verres à vinaigres pour dégustations" />
                <p>"Une méthode innovante"</p>
              </div>
                <div className="scroll-img-third">
                <img src={baieImg} alt="Photo de la baie de paulilles" />
                <p>"La baie de Paulilles à la fin de l’hiver"</p>
              </div>
              
            </div>
          </section>
        </section>  

        {/* ================= PART TWO ================= */}

          <section className="part-two">
              <h2>PRESENTATION DE LA CONFRERIE</h2>
              <div className="separator"></div>
              <p>
                <span className="tab"></span> Pourquoi donc cet intérêt pour les grands vinaigres, alors que l’humanité, dans de multiples domaines, a utilisé le vinaigre aux fins les plus diverses et l’a trop souvent, injustement qualifié de <strong>vin aigre</strong>, parce que souvent issu de mauvais vin, destiné qu’à de mauvais usages et ignoré quand il était élaboré en grand produit gastronomique ?
              </p>
          </section>

        {/* ================= PART THREE ================= */}


          <section className="part-three">
            <div className="part-three-img">
              <img src={barriquesImg} alt="Photohraphie de barriques reposant à l'ombre"/>
              <p>"Le berceau de la méthode d'Orléans"</p>
            </div>
            <div>
              <p>
                Le samedi 15 décembre 2012, notre ancêtre, l’association « Xuclatap, les Amis du Vin en Vallespir » visitait la vinaigrerie de la Guinelle à Port-Vendre, Hameau de Cosprons, au-dessus du magnifique écrin de l’Anse de Paulilles aux traits grecs, qui enchâsse un bijou de Méditerranée.
              </p>
              <p>
                Au milieu des vignes, au bord d’un ruisseau, le Correc de Calells, tout simplement… Dans la nature, au milieu des vignes, trônaient des barriques de vin de Banyuls et Collioure, dans lesquelles, au rythme des vents et sous la baguette du soleil, se transmutait le <strong>mystère du vinaigre</strong>.
              </p>
              <p>
                Je n’imaginais pas à quel point notre groupe se verrait prescrire par les qualités convaincantes de notre hôtesse, Maître Vinaigrière, <strong>Nathalie Lefort</strong>, une direction imprévue : celle des Grands Vinaigres.
              </p>
              <p>
                Pour elle, le créateur de grands vinaigres se trouvait au cœur de la gastronomie, au point de jonction des grands vins et de la grande restauration.
              </p>
              <p>
                Nous décidions alors, de créer une confrérie œnogastronomique pour nous associer à la défense de la gastronomie au travers de la valorisation des vinaigriers traditionnels.
              </p>
            </div>
          </section>

          {/* ================= PART FOUR ================= */}

          <section className="part-four">
              <h2>LA NAISSANCE DE LA CONFRERIE</h2>
              <div className="separator"></div>
              <p>
                Le dimanche 21 avril 2013, à 1600 m d’altitude, sur le territoire de la Commune de Prats-de-Mollo-La-Preste, au cœur du <strong>Massif du Canigou</strong>, dans le cadre chaleureux du Chalet Las Conques, est née la « Confrérie Xuclatap des Grands Vinaigres ».
              </p>
              <p>
                Elle a été intégrée alors, comme 48° confrérie en l’Académie des Confréries du Languedoc et du Roussillon en Occitanie. Le 24 février 2020 a été publié son changement de nom en <strong>« Confrérie des Grands Vinaigres Xuclatap »</strong>.
              </p>
              <p>
                L’amitié fraternelle, devenue confraternelle, demeure et place tous les membres de la confrérie sur pied d’égalité. Chacun doit assumer les fonctions qui lui sont confiées dans l’intérêt collectif et non en vue de l’établissement d’une supériorité hiérarchique ou honorifique. Son président a choisi le titre de Gran Animador, c’est-à-dire en <strong>grand animateur</strong>. Certains ironisent sur le titre de Grand Ventilateur !
              </p>
              <div className="images-part-four">
              </div>
          </section>

          {/* ================= PART FIVE ================= */}

          <section className="part-five">

              <blockquote>
                " Fraterniser les grands vinaigres et vignobles afin que les cœurs se lient "
              </blockquote>
              <div className="separator"></div>
              <div className="content-part-five">
                <div className="image-part-five">
                  <img src={tenuesImg} alt=""/>
                  <p>"Confrères et consoeurs"</p>
                </div>
                <div className="container-text-part-five">
                  <p>
                    En français, le nom catalan <strong>« Xuclatap »</strong> (prononcer <em>choucletap</em>) se traduit par <strong>« suce bouchon »</strong>. Il rappelle l’importance décisive du bouchon dans la naissance notamment des produits fermentés alcooliquement (vin, cidre, sagarno, bière, jus de fruits divers).
                  </p>

                  <p>
                    Il n’existe de ces grands produits fermentés que si le récipient est bien bouché. Mais il ne peut naître de grand vinaigre que si le récipient est bien débouché. C’est cela l’œuvre symbolique de notre Confrérie.
                  </p>

                  <p>
                    En portant un bouchon en sautoir, chaque membre de la confrérie permet le débouchage d’une barrique et favorise <strong>la naissance du vinaigre</strong>.
                  </p>
                </div>
              </div>
                  <p>
                    <strong>La « Confrérie des Grands Vinaigres Xuclatap »</strong> agira donc pour faire apprécier à leur juste valeur les qualités des grands vinaigres et faire connaître le mystère de leur origine par la <strong>transformation traditionnelle</strong> par la nature des grands vins dont ils sont issus, ainsi qu’à ce jour des autres produits permettant de manière traditionnelle la production de vinaigre.
                  </p>
                  <p>
                    Elle devra aussi, par la connaissance du travail des Maîtres Vinaigriers et Cuisiniers, favoriser leur rapprochement afin de réunir en toute fraternité les amis du vinaigre et de la gastronomie.
                  </p>
  
          </section>
      </main>
    </>
  );
}

export default Home;
