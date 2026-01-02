import "../style/home.scss";

import confreriesImg from "../assets/les-confreries.webp";
import banniereImg from "../assets/banniere-xuclatap.png";
import tenuesImg from "../assets/tenues.jpg"; 

function Home() {
  return (
    <>
      <main className="home">

        <section className="part-zero">
          <img src={confreriesImg} alt="Photo des confréries"/>
        </section>

        <section className="part-one">
          <div className="introduction-part-one">
            <div className="part-one-blockquote">
              <h2>"Il faut que tout change pour que tout demeure"</h2>
            </div>
            <h2>LE VINAIGRE DANS SA LUMIERE</h2>
            <p>
              <span className="tab"></span> Au travers de ce site Internet, vous allez découvrir la « Confrérie des Grands Vinaigres Xuclatap », la présentation de ses activités, les surprenants accords entre grande cuisine et grands vinaigres, ainsi que leurs caractéristiques historiques et scientifiques.
            </p>
            <img src={banniereImg} alt="Bannière de la confrérie des grands vinaigres" />
          </div>
        </section>  

        {/* ================= PART TWO ================= */}
        <section className="part-two">
          <div>
            <h2>Présentation de la confrérie</h2>
            <h3>Préambule</h3>

            <p>
              Pourquoi donc cet intérêt pour les grands vinaigres, alors que l’humanité, dans de multiples domaines, a utilisé le vinaigre aux fins les plus diverses et l’a trop souvent, injustement qualifié de vin aigre, parce que souvent issu de mauvais vin, destiné qu’à de mauvais usages et ignoré quand il était élaboré en grand produit gastronomique ?
            </p>

            <p>
              Le samedi 15 décembre 2012, notre ancêtre, l’association « Xuclatap, les Amis du Vin en Vallespir » visitait la vinaigrerie de la Guinelle à Port-Vendre, Hameau de Cosprons, au-dessus du magnifique écrin de l’Anse de Paulilles aux traits grecs, qui enchâsse un bijou de Méditerranée.
            </p>

            <p>
              Au milieu des vignes, au bord d’un ruisseau, le Correc de Calells, tout simplement… Dans la nature, au milieu des vignes, trônaient des barriques de vin de Banyuls et Collioure, dans lesquelles, au rythme des vents et sous la baguette du soleil, se transmutait le mystère du vinaigre.
            </p>

            <p>
              Je n’imaginais pas à quel point notre groupe se verrait prescrire par les qualités convaincantes de notre hôtesse, Maître Vinaigrière, Nathalie Lefort, une direction imprévue : celle des Grands Vinaigres.
            </p>

            <p>
              Pour elle, le créateur de grands vinaigres se trouvait au cœur de la gastronomie, au point de jonction des grands vins et de la grande restauration.
            </p>

            <p>
              Nous décidions alors, de créer une confrérie œnogastronomique pour nous associer à la défense de la gastronomie au travers de la valorisation des vinaigriers traditionnels.
            </p>
          </div>
        </section>

        {/* ================= PART THREE ================= */}
        <section className="part-three">
          <div>
            <h2>La naissance de la confrérie</h2>
            <div>
              <p>
                Le dimanche 21 avril 2013, à 1600 m d’altitude, sur le territoire de la Commune de Prats-de-Mollo-La-Preste, au cœur du Massif du Canigou, dans le cadre chaleureux du Chalet Las Conques, est née la « Confrérie Xuclatap des Grands Vinaigres ».
              </p>

              <p>
                Elle a été intégrée alors, comme 48° confrérie en l’Académie des Confréries du Languedoc et du Roussillon en Occitanie. Le 24 février 2020 a été publié son changement de nom en « Confrérie des Grands Vinaigres Xuclatap ».
              </p>

              <p>
                L’amitié fraternelle, devenue confraternelle, demeure et place tous les membres de la confrérie sur pied d’égalité. Chacun doit assumer les fonctions qui lui sont confiées dans l’intérêt collectif et non en vue de l’établissement d’une supériorité hiérarchique ou honorifique.
              </p>

              <img src={tenuesImg} alt="Tenues de la confrérie des grands vinaigres"/>

              <p>
                Son président a voulu éviter établissement d’une supériorité hiérarchique ou honorifique et a choisi le titre de <strong>Gran Animador</strong>, c’est-à-dire en grand animateur. Certains ironisent sur le titre de Grand Ventilateur !
              </p>

              <blockquote>
                « Fraterniser les grands vinaigres et vignobles afin que les cœurs se lient »
              </blockquote>

              <p>
                En français, le nom catalan « Xuclatap » (prononcer <em>choucletap</em>) se traduit par « suce bouchon ». Il rappelle l’importance décisive du bouchon dans la naissance notamment des produits fermentés alcooliquement (vin, cidre, sagarno, bière, jus de fruits divers).
              </p>

              <p>
                Il n’existe de ces grands produits fermentés que si le récipient est bien bouché. Mais il ne peut naître de grand vinaigre que si le récipient est bien débouché. C’est cela l’œuvre symbolique de notre Confrérie.
              </p>

              <p>
                En portant un bouchon en sautoir, chaque membre de la confrérie permet le débouchage d’une barrique et favorise la naissance du vinaigre.
              </p>

              <p>
                La « Confrérie des Grands Vinaigres Xuclatap » agira donc pour faire apprécier à leur juste valeur les qualités des grands vinaigres et faire connaître le mystère de leur origine par la transformation traditionnelle par la nature des grands vins dont ils sont issus, ainsi qu’à ce jour des autres produits permettant de manière traditionnelle la production de vinaigre.
              </p>

              <p>
                Elle devra aussi, par la connaissance du travail des Maîtres Vinaigriers et Cuisiniers, favoriser leur rapprochement afin de réunir en toute fraternité les amis du vinaigre et de la gastronomie.
              </p>

              <p>
                « Le Repas Gastronomique des Français », reconnu par l’UNESCO, en constitue la ligne directrice (voir « Le Vinaigre en sa Lumière »).
              </p>

              <p>
                La Confrérie des Grands Vinaigres Xuclatap appartient à la catégorie des confréries œnogastronomiques. Elle est constituée sous forme d’association française loi de 1901 (N° Préfecture Perpignan : W662006187), immatriculée sous l’identifiant SIRET 944 978 774 00015, domiciliée 34, rue Jean Jaurès, 66740 St Génis des Fontaines, France. Elle est représentée par son Président, Jean-Luc Vicens.
              </p>

              <p>
                Elle fait partie, en France, des rares défenseurs de la cause des grands vinaigres naturels et semble être la seule à être indépendante.
              </p>

              <ul>
                <li>Académie des Confréries du Languedoc et du Roussillon en Occitanie</li>
                <li>Fédération des Confréries des Régions de France</li>
                <li>Conseil Européen des Confréries Oeno-gastronomiques (CEUCO)</li>
              </ul>

              <p>
                Elle est reconnue au « Patrimoine Culturel Immatériel en France du Ministère de la Culture ».
              </p>

              <p>
                Elle a une vocation nationale pour fédérer des Maîtres Vinaigriers issus de la France Métropolitaine, ainsi que des Territoires et Départements d’Outremer.
              </p>

            </div>
          </div>
        </section>

      </main>
    </>
  );
}

export default Home;
